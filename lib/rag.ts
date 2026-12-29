import { CLUSTERS, NODES, PERSON, TYPE_LABELS, type NetworkNode } from '@/data/network';
import { nodeById, skillsOf, usedIn } from './graph';

/**
 * Retrieval for "Ask the network". Every node becomes a short document (plus one profile document),
 * so the assistant only knows what the site says, and every retrieved document maps back to the node
 * ids that light up while it answers.
 *
 *   embed()        OpenAI embeddings when OPENAI_API_KEY is set, else Voyage (VOYAGE_API_KEY).
 *   vectorSearch() top matches from Supabase pgvector (supabase/schema.sql, filled by scripts/ingest.ts).
 *   keywordSearch() a BM25 fallback over the same documents when there is no vector store.
 */

export type Doc = {
  id: string;
  /** The node ids this document is about (they light up in the network). */
  nodes: string[];
  label: string;
  href: string;
  content: string;
  /** One sentence, used when there is no language model to write an answer. */
  summary: string;
};

const href = (n: NetworkNode) => (n.type === 'project' ? `/projects/${n.id}` : n.type === 'experience' ? '/#experience' : n.type === 'venture' ? '/#ventures' : n.type === 'core' ? '/#about' : '/#skills');
const names = (nodes: NetworkNode[]) => nodes.map((n) => n.label).join(', ');

function nodeDoc(n: NetworkNode): Doc {
  const skills = skillsOf(n.id);
  const lines: string[] = [];
  let summary = `${n.label}: ${n.description}`;
  switch (n.type) {
    case 'project':
      lines.push(`${n.label} is a project by ${PERSON.name} (${n.category}).`, n.description);
      if (n.role) lines.push(`Praveen's role: ${n.role}.`);
      if (n.problem) lines.push(`Problem: ${n.problem}`);
      if (n.details?.length) lines.push(`What Praveen built: ${n.details.join('; ')}.`);
      if (skills.length || n.extraStack?.length) lines.push(`Stack: ${[...skills.map((s) => s.label), ...(n.extraStack ?? [])].join(', ')}.`);
      if (n.links?.live) lines.push(`Live site: ${n.links.live}`);
      if (n.quote) lines.push(`Client quote from ${n.quote.name}, ${n.quote.role}: "${n.quote.text}"`);
      if (skills.length) summary += ` Built with ${names(skills)}.`;
      break;
    case 'experience':
      lines.push(`${n.role} at ${n.org}, ${n.place}${n.year ? `, ${n.year}` : ''}.`, ...(n.details ?? []));
      if (skills.length) lines.push(`Skills used: ${names(skills)}.`);
      summary = `${n.role} at ${n.org}${n.year ? ` (${n.year})` : ''}: ${n.details?.[0] ?? n.description}.`;
      break;
    case 'venture':
      lines.push(`${n.label}: Praveen is ${n.role}. ${n.description}`, ...(n.details ?? []));
      if (n.links?.live) lines.push(`Website: ${n.links.live}`);
      summary = `${n.label} (${n.role}): ${n.description}`;
      break;
    case 'skill':
    case 'learning':
    case 'ghost': {
      const used = usedIn(n.id);
      lines.push(`${n.label} — ${CLUSTERS[n.cluster].label} ${n.type === 'skill' ? 'skill' : TYPE_LABELS[n.type].toLowerCase()} of ${PERSON.name}. ${n.description}`);
      if (n.details?.length) lines.push(n.details.join('; ') + '.');
      if (used.length) lines.push(`Used in: ${names(used)}.`);
      if (used.length) summary += ` Used in ${names(used)}.`;
      break;
    }
    case 'core':
      break;
  }
  return { id: n.id, nodes: [n.id], label: n.label, href: href(n), content: lines.join(' '), summary };
}

export function buildDocs(): Doc[] {
  const docs: Doc[] = [
    {
      id: 'profile',
      nodes: ['praveen'],
      label: 'Profile',
      href: '/#about',
      summary: `${PERSON.name} is a ${PERSON.role} in ${PERSON.location}. ${PERSON.status}.`,
      content: [
        `${PERSON.name} is a ${PERSON.role} based in ${PERSON.location}, building SaaS products and AI-powered apps.`,
        `Availability and roles: ${PERSON.status}.`,
        `Contact: email ${PERSON.email}, LinkedIn ${PERSON.links.linkedin}, GitHub ${PERSON.links.github}, website ${PERSON.links.website}.`,
        `Education: Diploma in Computer Engineering, ${PERSON.alumniOf}.`,
        `Experience: ${NODES.filter((n) => n.type === 'experience' && n.year)
          .map((n) => `${n.role} at ${n.org} (${n.year})`)
          .join('; ')}.`,
        `Projects: ${names(NODES.filter((n) => n.type === 'project'))}.`,
      ].join(' '),
    },
  ];
  for (const n of NODES) if (n.type !== 'core') docs.push(nodeDoc(n));
  return docs;
}

/* ---------------- Embeddings and vector search ---------------- */

export const embeddingModel = () => (process.env.OPENAI_API_KEY ? process.env.OPENAI_EMBEDDING_MODEL || 'text-embedding-3-small' : process.env.VOYAGE_API_KEY ? process.env.VOYAGE_MODEL || 'voyage-3.5-lite' : null);

/** Embed texts with OpenAI or Voyage. `kind` matters for Voyage (queries and documents are embedded differently). */
export async function embed(texts: string[], kind: 'query' | 'document'): Promise<number[][]> {
  const model = embeddingModel();
  if (!model) throw new Error('No embedding provider configured');
  const openai = !!process.env.OPENAI_API_KEY;
  const res = await fetch(openai ? 'https://api.openai.com/v1/embeddings' : 'https://api.voyageai.com/v1/embeddings', {
    method: 'POST',
    headers: { Authorization: `Bearer ${openai ? process.env.OPENAI_API_KEY : process.env.VOYAGE_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(openai ? { input: texts, model } : { input: texts, model, input_type: kind }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Embeddings ${res.status}`);
  const json = (await res.json()) as { data: { embedding: number[]; index: number }[] };
  return json.data.sort((a, b) => a.index - b.index).map((d) => d.embedding);
}

/** Top `count` documents for a question from Supabase pgvector, or null when it is not configured. */
export async function vectorSearch(question: string, count = 4): Promise<Doc[] | null> {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
  const model = embeddingModel();
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !model) return null;
  const [vector] = await embed([question], 'query');
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/match_documents`, {
    method: 'POST',
    headers: { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query_embedding: vector, match_count: count, embedding_model: model }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}`);
  const rows = (await res.json()) as (Doc & { similarity: number })[];
  return rows.filter((r) => r.similarity > 0.2);
}

/* ---------------- Keyword search (no vector store) ---------------- */

const STOP = new Set('a an and are as at be but by can did do does for from has have he his how i in is it its me my of on or praveen prasad s so tell that the their them they this to was what when where which who why with you your about any'.split(' '));
const SYNONYMS: Record<string, string> = { nextjs: 'next.js', node: 'node.js', nodejs: 'node.js', llm: 'ai', llms: 'ai', gpt: 'openai', agent: 'agents', agentic: 'agents', job: 'work', jobs: 'work', hire: 'roles', hiring: 'roles', role: 'roles', relocate: 'remote', relocation: 'remote', claude: 'claude' };

const tokens = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9.+#\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/\.$/, ''))
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map((t) => SYNONYMS[t] ?? t);

/** BM25 ranking over the documents. */
export function keywordSearch(question: string, docs: Doc[], limit = 4) {
  const query = [...new Set(tokens(question))];
  if (!query.length) return [];
  const docTokens = docs.map((d) => tokens(`${d.label} ${d.label} ${d.content}`));
  const avg = docTokens.reduce((n, t) => n + t.length, 0) / docTokens.length;
  const df = (term: string) => docTokens.filter((t) => t.includes(term)).length;
  return docs
    .map((doc, i) => {
      const t = docTokens[i];
      const score = query.reduce((sum, term) => {
        const tf = t.filter((x) => x === term).length;
        if (!tf) return sum;
        const idf = Math.log(1 + (docs.length - df(term) + 0.5) / (df(term) + 0.5));
        return sum + (idf * tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * (t.length / avg)));
      }, 0);
      return { doc, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.doc);
}

/** Node ids to light up for a set of documents: the documents' own nodes. */
export const nodesFor = (docs: Doc[]) => [...new Set(docs.flatMap((d) => d.nodes))].filter((id) => nodeById(id));
