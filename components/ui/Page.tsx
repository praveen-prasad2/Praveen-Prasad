import Image from 'next/image';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { HOME, PAGES, SITE, type Project } from '@/content/content';
import { formatDate, type Post } from '@/content/blog';
import { JsonLd } from './JsonLd';
import { buttonClass } from './button';

/** Building blocks for the inner pages (projects, blog, services, resume). */

type Crumb = { name: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: PAGES.home, href: '/' }, ...items];
  return (
    <>
      <nav aria-label={PAGES.breadcrumb} className="mb-8">
        <ol className="flex flex-wrap items-center gap-x-2 text-[16px] text-ink-muted">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <Link href={c.href} className="link py-1 text-ink">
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

export function PageHero({ crumbs, title, lead, children }: { crumbs: Crumb[]; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <header className="container pb-12 pt-10 md:pb-16 md:pt-16">
      <Breadcrumbs items={crumbs} />
      <h1 className="max-w-4xl text-[2.5rem] leading-[1.05] md:text-[4rem]">{title}</h1>
      {lead && <p className="lead mt-6">{lead}</p>}
      {children}
    </header>
  );
}

export function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-8 text-[1.8rem] leading-tight md:text-[2.5rem]">
      {children}
    </h2>
  );
}

/** FAQ on native <details>: works without JavaScript and every answer stays in the HTML. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <>
      <div className="divide-y divide-line-strong border-y border-line-strong">
        {items.map((item, i) => (
          <details key={item.q} className="group" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
              <h3 className="font-sans text-[1.15rem] tracking-normal">{item.q}</h3>
              <Plus size={20} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="max-w-read pb-6 text-ink-muted">{item.a}</p>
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
  const C = PAGES.cta;
  return (
    <section className="border-t border-line bg-surface">
      <div className="container flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20">
        <div>
          <h2 className="h2">{C.title}</h2>
          <p className="lead mt-3">{C.text}</p>
        </div>
        <Link href={HOME.cta.primary.href} className={buttonClass('primary')}>
          {C.button}
        </Link>
      </div>
    </section>
  );
}

/** One project in a list: screenshot when there is a real one, then name, summary and stack. */
export function ProjectCard({ project: p, heading: H = 'h3' }: { project: Project; heading?: 'h2' | 'h3' }) {
  return (
    <li className="relative">
      {p.image && (
        <div className="mb-5 overflow-hidden rounded-panel border border-line-strong">
          <Image src={p.image} alt="" width={1440} height={900} sizes="(min-width: 1024px) 560px, 92vw" className="h-auto w-full" />
        </div>
      )}
      <H className="text-[1.5rem] leading-tight">
        <Link href={`/projects/${p.id}`} className="link decoration-transparent after:absolute after:inset-0">
          {p.name}
        </Link>
      </H>
      <p className="mt-2 text-ink-muted">{p.summary}</p>
      {p.stack.length > 0 && <p className="mt-1 text-[16px] text-ink-muted">{p.stack.join(', ')}</p>}
    </li>
  );
}

export function PostCard({ post, heading: H = 'h3' }: { post: Post; heading?: 'h2' | 'h3' }) {
  return (
    <li className="relative border-t border-line-strong pt-5">
      <p className="label">
        {post.tag}, <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      <H className="mt-2 text-[1.5rem] leading-tight">
        <Link href={`/blog/${post.slug}`} className="link decoration-transparent after:absolute after:inset-0">
          {post.title}
        </Link>
      </H>
      <p className="mt-2 text-ink-muted">{post.description}</p>
    </li>
  );
}
