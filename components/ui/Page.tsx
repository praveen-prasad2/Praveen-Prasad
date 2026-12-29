import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { CLUSTERS, COPY, SITE, type NetworkNode } from '@/data/network';
import { formatDate, type Post } from '@/content/blog';
import { skillsOf } from '@/lib/graph';
import { JsonLd } from './JsonLd';
import { buttonClass } from './button';
import ProjectShot from './ProjectShot';

/** Building blocks for the inner pages (projects, blog, services, résumé), in the Network's style. */

type Crumb = { name: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: COPY.pages.home, href: '/' }, ...items];
  return (
    <>
      <nav aria-label={COPY.pages.breadcrumb} className="mb-10">
        <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="h-px w-5 bg-line-strong" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-ink-muted">
                  {c.name}
                </span>
              ) : (
                <Link href={c.href} className="hover:text-ink">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE.url}${c.href === '/' ? '' : c.href}` })),
        }}
      />
    </>
  );
}

export function PageHero({ crumbs, label, title, lead, children }: { crumbs: Crumb[]; label?: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <header className="container pb-14 pt-28 md:pb-20 md:pt-36">
      <Breadcrumbs items={crumbs} />
      {label && <p className="label">{label}</p>}
      <h1 className="mt-4 max-w-4xl text-5xl leading-[0.98] md:text-7xl">{title}</h1>
      {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
      {children}
    </header>
  );
}

export function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-8 text-3xl md:text-4xl">
      {children}
    </h2>
  );
}

/** FAQ on native <details>: works without JavaScript and every answer stays in the HTML. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <>
      <div className="divide-y divide-line border-y border-line">
        {items.map((item, i) => (
          <details key={item.q} className="group" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
              <h3 className="font-sans text-[17px] font-medium tracking-normal">{item.q}</h3>
              <Plus size={18} aria-hidden="true" className="shrink-0 text-ink-muted transition duration-300 group-open:rotate-45" />
            </summary>
            <p className="max-w-3xl pb-6 leading-relaxed text-ink-muted">{item.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
        }}
      />
    </>
  );
}

export function CtaBand() {
  const C = COPY.pages.cta;
  return (
    <section className="border-t border-line">
      <div className="container flex flex-col items-start justify-between gap-8 py-20 md:flex-row md:items-end">
        <div>
          <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">{C.title}</h2>
          <p className="lead mt-4 max-w-xl">{C.text}</p>
        </div>
        <Link href="/#contact" className={buttonClass('primary')}>
          {C.button} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function ProjectCard({ project }: { project: NetworkNode }) {
  return (
    <li className="panel group relative flex flex-col p-5 transition-colors hover:border-line-strong">
      <ProjectShot node={project} sizes="(min-width: 1024px) 400px, 100vw" />
      <p className="label mt-5">{project.category}</p>
      <h3 className="mt-2 text-2xl">
        <Link href={`/projects/${project.id}`} className="after:absolute after:inset-0">
          {project.label}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={COPY.labels.stack}>
        {skillsOf(project.id).map((s) => (
          <li key={s.id} className="chip !text-[10px]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: CLUSTERS[s.cluster].color }} />
            {s.label}
          </li>
        ))}
      </ul>
      {project.links?.live && (
        <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="relative z-10 mt-auto inline-flex items-center gap-1 pt-5 text-sm text-ink-muted hover:text-ink">
          {COPY.panel.live} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      )}
    </li>
  );
}

export function PostCard({ post }: { post: Post }) {
  const C = COPY.pages.blog;
  return (
    <li className="panel group relative flex flex-col p-6 transition-colors hover:border-line-strong">
      <p className="label">
        {post.tag} · <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      <h3 className="mt-3 text-2xl leading-tight">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{post.description}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-ink">
        {C.read} <ArrowRight size={15} aria-hidden="true" className="transition group-hover:translate-x-1" />
      </span>
    </li>
  );
}
