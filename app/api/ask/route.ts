import Anthropic from '@anthropic-ai/sdk';
import { PERSON } from '@/data/network';
import { buildDocs, keywordSearch, nodesFor, vectorSearch, type Doc } from '@/lib/rag';

/**
 * "Ask the network": retrieval-augmented answers about Praveen's work, streamed as NDJSON lines:
 *   {"type":"sources","sources":[...],"nodes":[...]}  first, so the network lights up right away
 *   {"type":"text","text":"..."}                       the answer, in pieces
 *   {"type":"done"}
 *
 * Retrieval: Supabase pgvector (top 4) when configured, otherwise a keyword search over the same documents.
 * Answer: Claude when ANTHROPIC_API_KEY is set, else OpenAI when OPENAI_API_KEY is set, else the
 * matching notes are quoted directly. API keys stay on the server. Rate limited per IP.
 */

const DOCS = buildDocs();
const CLAUDE_MODEL = process.env.ANTHROPIC_MODEL || 'claude-opus-5-5';
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

/* ---------- Rate limit: 6 questions a minute, 40 a day, per IP (per server instance). ---------- */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 86_400_000);
  if (recent.filter((t) => now - t < 60_000).length >= 6 || recent.length >= 40) return true;
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

const SYSTEM = `You answer visitors' questions on ${PERSON.name}'s portfolio website ("Ask the network"). ${PERSON.name} is a ${PERSON.role} in ${PERSON.location}.

Answer only from the documents provided with the question. If they do not contain the answer, say "I don't know" and suggest emailing ${PERSON.email}. Never invent projects, employers, clients, numbers, dates or skills.

Write in the third person ("Praveen built..."), in plain, friendly English, in two to four short sentences. No headings, no markdown, no lists unless the visitor asks for one. If a question is not about Praveen or his work, say you can only answer questions about Praveen.`;

const prompt = (question: string, docs: Doc[]) =>
  `<documents>\n${docs.map((d, i) => `<document index="${i + 1}" source="${d.label}">\n${d.content}\n</document>`).join('\n') || '(no matching documents)'}\n</documents>\n\nVisitor's question: ${question}`;

let anthropic: Anthropic | null = null;

/** Stream the answer from Claude. Yields text pieces. */
async function* claude(question: string, docs: Doc[]) {
  anthropic ??= new Anthropic();
  const stream = anthropic.beta.messages.stream({
    model: CLAUDE_MODEL,
    max_tokens: 4000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'low' },
    system: SYSTEM,
    messages: [{ role: 'user', content: prompt(question, docs) }],
  });
  for await (const event of stream) {
    if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') yield event.delta.text;
  }
  const message = await stream.finalMessage();
  if (message.stop_reason === 'refusal') throw new Error('refusal');
}

/** Stream the answer from OpenAI's chat completions API (server-sent events). */
async function* openai(question: string, docs: Doc[]) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      stream: true,
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: prompt(question, docs) },
      ],
    }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok || !res.body) throw new Error(`OpenAI ${res.status}`);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      const data = line.replace(/^data: /, '').trim();
      if (!data || data === '[DONE]') continue;
      const text = JSON.parse(data).choices?.[0]?.delta?.content;
      if (text) yield text as string;
    }
  }
}

/** Without a language model: the matching documents' one-line summaries. */
function quote(docs: Doc[]) {
  if (!docs.length) return `I don't know — that isn't in Praveen's notes. Try asking about his projects, experience or skills, or email ${PERSON.email}.`;
  return `Here's what Praveen's notes say. ${docs
    .slice(0, 3)
    .map((d) => d.summary)
    .join(' ')}`;
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (limited(ip)) return Response.json({ error: 'rate_limited' }, { status: 429 });

  let question = '';
  try {
    const body = await request.json();
    question = typeof body.question === 'string' ? body.question.trim().slice(0, 300) : '';
  } catch {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }
  if (question.length < 3) return Response.json({ error: 'invalid' }, { status: 400 });

  let docs: Doc[] | null = null;
  try {
    docs = await vectorSearch(question);
  } catch (error) {
    console.error('[ask] vector search failed, using keyword search', error);
  }
  if (!docs?.length) docs = keywordSearch(question, DOCS);
  const found = docs;

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (obj: object) => controller.enqueue(encoder.encode(JSON.stringify(obj) + '\n'));
      send({ type: 'sources', sources: found.slice(0, 3).map((d) => ({ id: d.nodes[0], label: d.label, href: d.href })), nodes: nodesFor(found) });

      const generator = process.env.ANTHROPIC_API_KEY ? claude : process.env.OPENAI_API_KEY ? openai : null;
      let wrote = false;
      if (generator) {
        try {
          for await (const text of generator(question, found)) {
            wrote = true;
            send({ type: 'text', text });
          }
        } catch (error) {
          if (error instanceof Anthropic.RateLimitError) console.error('[ask] Claude rate limited');
          else if (error instanceof Anthropic.APIError) console.error(`[ask] Claude error ${error.status}`, error.message);
          else console.error('[ask] generation failed', error);
        }
      }
      // No model, or it failed before writing anything: answer from the notes directly.
      if (!wrote) send({ type: 'text', text: quote(found) });
      send({ type: 'done' });
      controller.close();
    },
  });

  return new Response(body, { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store' } });
}
