-- Knowledge base for "Ask the network".
-- Run once in the Supabase SQL editor, then fill it with:  npx tsx --env-file=.env.local scripts/ingest.ts
--
-- The embedding column has no fixed size, so either provider works: OpenAI text-embedding-3-small
-- (1536 dimensions) or Voyage voyage-3.5-lite (1024). Each row records the model that embedded it, and
-- searches only compare vectors from the same model. With ~40 documents an exact scan is instant,
-- so there is no index.

create extension if not exists vector;

drop function if exists match_documents(vector, int);
drop function if exists match_documents(vector, int, text);
drop table if exists documents;

create table documents (
  id text primary key,
  nodes text[] not null default '{}',  -- network node ids this document is about (they light up)
  label text not null,
  href text,
  content text not null,
  summary text,
  model text not null,                 -- the embedding model
  embedding vector not null
);

-- Only the server (service role key) reads or writes this table.
alter table documents enable row level security;

create or replace function match_documents(query_embedding vector, match_count int default 4, embedding_model text default null)
returns table (id text, nodes text[], label text, href text, content text, summary text, similarity float)
language sql stable
as $$
  select d.id, d.nodes, d.label, d.href, d.content, d.summary, 1 - (d.embedding <=> query_embedding) as similarity
  from documents d
  where embedding_model is null or d.model = embedding_model
  order by d.embedding <=> query_embedding
  limit match_count;
$$;
