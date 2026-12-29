import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HOME, PAGES, PERSON, PROJECTS, SITE, TESTIMONIALS, getProject } from '@/content/content';
import { SERVICE_PAGES } from '@/content/service-pages';
import { pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/ui/JsonLd';
import { buttonClass } from '@/components/ui/button';
import { CtaBand, PageHero, ProjectCard, SectionTitle } from '@/components/ui/Page';

const C = PAGES.projects;
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.id }));

export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: `${p.name}: ${p.category} | ${PERSON.name}`, description: `${p.summary} ${p.problem}`, path: `/projects/${p.id}` });
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const service = SERVICE_PAGES.find((s) => s.slug === p.service);
  const quote = TESTIMONIALS.find((t) => t.id === p.testimonial);
  const more = PROJECTS.filter((x) => x.id !== p.id && x.image).slice(0, 2);

  return (
    <>
      <PageHero
        crumbs={[
          { name: C.h1, href: '/projects' },
          { name: p.name, href: `/projects/${p.id}` },
        ]}
        title={p.name}
        lead={p.summary}
      >
        {p.url && (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className={buttonClass('primary', 'mt-8')}>
            {C.live} <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only">{HOME.work.labels.newTab}</span>
          </a>
        )}
      </PageHero>

      <div className="container pb-24">
        {p.image && (
          <div className="mb-14 overflow-hidden rounded-panel border border-line-strong">
            <Image src={p.image} alt={p.imageAlt ?? p.name} width={1440} height={900} priority sizes="(min-width: 1240px) 1144px, 92vw" className="h-auto w-full" />
          </div>
        )}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
          <article className="prose-page max-w-read">
            <h2 className="!mt-0">{C.problem}</h2>
            <p>{p.problem}</p>
            <h2>{C.built}</h2>
            <ul>
              {p.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            {quote && (
              <figure className="mt-12 border-t border-line-strong pt-6">
                <blockquote className="font-display text-[1.5rem] font-medium leading-[1.35] tracking-[-0.015em]">“{quote.quote}”</blockquote>
                <figcaption className="mt-4 text-ink-muted">
                  {quote.name}, {quote.role}
                </figcaption>
              </figure>
            )}
          </article>
          <aside className="space-y-8">
            {p.stack.length > 0 && (
              <div>
                <h2 className="text-[1.2rem]">{C.stack}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {service && (
              <div>
                <h2 className="text-[1.2rem]">{C.related}</h2>
                <Link href={`/${service.slug}`} className="link mt-1 inline-flex items-center gap-2 py-2">
                  {service.h1} <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>

      <section className="section border-t border-line" aria-labelledby="more-projects">
        <div className="container">
          <SectionTitle id="more-projects">{C.more}</SectionTitle>
          <ul className="grid gap-10 md:grid-cols-2">
            {more.map((x) => (
              <ProjectCard key={x.id} project={x} />
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: p.name,
          description: p.summary,
          url: `${SITE.url}/projects/${p.id}`,
          creator: { '@id': `${SITE.url}/#person` },
          ...(p.image && { image: `${SITE.url}${p.image}` }),
          ...(p.stack.length > 0 && { keywords: p.stack.join(', ') }),
        }}
      />
    </>
  );
}
