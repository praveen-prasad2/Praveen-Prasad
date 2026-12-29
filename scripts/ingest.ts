/**
 * Embeds the network's documents (lib/rag.ts, built from data/network.ts) and stores them in Supabase
 * pgvector for "Ask the network". Run again whenever data/network.ts changes:
 *
 *   npx tsx --env-file=.env.local scripts/ingest.ts
 *
 * Needs SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and an embedding key (OPENAI_API_KEY or VOYAGE_API_KEY),
 * and supabase/schema.sql applied once.
 */
import { buildDocs, embed, embeddingModel } from '../lib/rag';

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;

async function main() {
  const model = embeddingModel();
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !model) {
    throw new Error('Set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and OPENAI_API_KEY or VOYAGE_API_KEY (e.g. in .env.local).');
  }
  const docs = buildDocs();
  const vectors = await embed(
    docs.map((d) => `${d.label}\n${d.content}`),
    'document'
  );
  const rows = docs.map((d, i) => ({ ...d, model, embedding: vectors[i] }));
  const headers = { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type': 'application/json' };

  const res = await fetch(`${SUPABASE_URL}/rest/v1/documents?on_conflict=id`, {
    method: 'POST',
    headers: { ...headers, Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify(rows),
  });
  if (!res.ok) throw new Error(`Supabase: ${res.status} ${await res.text()}`);

  // Remove documents for nodes that no longer exist.
  const ids = docs.map((d) => `"${d.id}"`).join(',');
  await fetch(`${SUPABASE_URL}/rest/v1/documents?id=not.in.(${encodeURIComponent(ids)})`, { method: 'DELETE', headers });

  console.log(`Embedded ${rows.length} documents with ${model} and stored them in Supabase.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
