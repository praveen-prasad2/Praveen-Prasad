# Praveen Prasad's portfolio

A landing page built around one idea: "From message to live". A chat bubble turns into a plan, a design, a working system and a live product, then comes back empty for the visitor's own idea.

Next.js 15 (App Router), TypeScript, Tailwind CSS. GSAP and Lenis are installed for the motion stage.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Where things live

| Path | What |
|---|---|
| `content/content.ts` | **All site content**: person, projects, jobs, testimonials and every line of UI copy. |
| `content/blog.ts`, `content/service-pages.ts` | Blog posts and the three service pages. |
| `components/story/` | The bubble and its stages (HTML and SVG). |
| `components/home/` | Home page sections. |
| `components/ui/` | Building blocks for the inner pages. |
| `public/work/` | Real screenshots of the live sites, 1440 x 900. |

## Filling in placeholders

Search for `TODO` in `content/content.ts`. A project with `role: null`, or a missing `PERSON.photo`, shows a labelled placeholder on the site.

## Colour rule

Yellow (`idea`) marks an idea. Green (`live`) marks something that is live. Use them for nothing else.

## Updating the resume PDF

`public/resume.pdf` is printed from `/resume`. After changing jobs, projects or skills, open `/resume`, print it to PDF without headers and footers, and save it over that file.

The previous "network" version of the site is on the `backup/network-version` branch.
