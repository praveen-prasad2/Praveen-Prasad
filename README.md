# The Line — Praveen Prasad's portfolio

A portfolio designed as a transit map. Skills are coloured lines (Frontend, Full Stack, AI, Founder), projects and jobs are stations, and a train follows you down the page.

Next.js 15 (App Router) · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Lenis

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Where things live

| Path | What |
|---|---|
| `data/content.ts` | **All site content**: lines, stations, map coordinates, projects, journey, ventures and every piece of UI copy. Edit this file to change the site. |
| `content/blog.ts`, `content/service-pages.ts` | Blog posts and the three service landing pages. |
| `components/line/` | The UI: route map, journey, signboards, enquiry counter, ticket form, header and footer. |
| `app/api/ask` | Enquiry Counter (RAG) endpoint. |
| `app/api/contact` | Ticket form endpoint (sends email with Resend). |
| `lib/knowledge.ts` | Builds the Enquiry Counter's documents from `data/content.ts`, plus a keyword-search fallback. |
| `supabase/schema.sql`, `scripts/ingest.ts` | Vector database setup for the Enquiry Counter. |

### Adding a project

1. Add an entry to `PROJECTS` in `data/content.ts` (it gets a signboard, a case-study page at `/projects/<slug>` and a sitemap entry).
2. To show it on the route map, add a station to `MAP.stations` with its `x`/`y` on one of the lines.
3. If the Enquiry Counter uses Supabase, re-run the ingest script (below).

## Environment variables

Everything is optional: without keys, the site still works and the Enquiry Counter answers from a keyword search.

| Variable | Used for |
|---|---|
| `ANTHROPIC_API_KEY` | Enquiry Counter answers written by Claude. Without it, the counter quotes the matching notes. |
| `ANTHROPIC_MODEL` | Optional model override (default `claude-opus-5-5`). |
| `VOYAGE_API_KEY` | Embeddings for vector search. |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Supabase pgvector store. Server-side only: never expose the service role key to the browser. |
| `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` | Ticket form email delivery. Without them, the form falls back to opening the visitor's mail app. |

Put them in `.env.local` for development and in the Vercel project settings for production.

## Enquiry Counter (RAG) setup

1. Create a Supabase project and run `supabase/schema.sql` in its SQL editor (enables `pgvector`, creates the `documents` table and the `match_documents` function).
2. Set `VOYAGE_API_KEY`, `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`.
3. Embed the content: `npx tsx --env-file=.env.local scripts/ingest.ts`. Run it again whenever `data/content.ts` changes.

Questions are rate limited to 6 a minute and 40 a day per IP. The limit is kept in memory, so it is per server instance; use a shared store such as Upstash if you need a strict global limit.

## Deploying

Deploy to Vercel (or any Node host). The site needs a server for `/api/ask`, `/api/contact` and the OG image, so a static export will not work.
