import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CLUSTERS, COPY, PERSON, SITE } from '@/data/network';
import { SERVICE_PAGES } from '@/content/service-pages';
import { PROJECT_NODES, getProject, skillsOf } from '@/lib/graph';
import { pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/ui/JsonLd';
import { buttonClass } from '@/components/ui/button';
import { CtaBand, PageHero, ProjectCard, SectionTitle } from '@/components/ui/Page';
import ProjectShot from '@/components/ui/ProjectShot';

const C = COPY.pages.projects;
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECT_NODES.map((p) => ({ slug: p.id }));

export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: `${p.label}: ${p.category} | ${PERSON.name}`, description: `${p.description} ${p.problem ?? ''}`.trim(), path: `/projects/${p.id}` });
}

/** A project's case study: the crawlable version of its detail panel. */
export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const skills = skillsOf(p.id);
  const service = SERVICE_PAGES.find((s) => `/${s.slug}` === p.service);
  const more = PROJECT_NODES.filter((x) => x.id !== p.id).slice(0, 3);

  return (
    <>
      <PageHero crumbs={[{ name: C.h1, href: '/projects' }, { name: p.label, href: `/projects/${p.id}` }]} label={[p.category, p.role].filter(Boolean).join(' · ')} title={p.label} lead={p.description}>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.links?.live && (
            <a href={p.links.live} target="_blank" rel="noopener noreferrer" className={buttonClass('primary')}>
              {COPY.panel.live} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
          {p.links?.github && (
            <a href={p.links.github} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary')}>
              {COPY.panel.code} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
          <Link href="/" className={buttonClass('secondary')}>
            <ArrowLeft size={17} aria-hidden="true" /> {C.back}
          </Link>
        </div>
      </PageHero>

      <div className="container grid gap-12 pb-24 lg:grid-cols-[1.3fr_.7fr]">
        <article>
          <ProjectShot node={p} priority sizes="(min-width: 1024px) 760px, 100vw" />
          {p.problem && (
            <>
              <h2 className="mt-12 text-3xl">{COPY.panel.problem}</h2>
              <p className="lead mt-4">{p.problem}</p>
            </>
          )}
          {p.details?.length ? (
            <>
              <h2 className="mt-12 text-3xl">{COPY.panel.built}</h2>
              <ul className="mt-5 space-y-3">
                {p.details.map((d) => (
                  <li key={d} className="flex gap-3 text-lg text-ink-muted">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-hub" />
                    {d}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {p.quote && (
            <figure className="panel mt-12 p-6 md:p-8">
              <blockquote className="font-display text-2xl leading-snug">“{p.quote.text}”</blockquote>
              <figcaption className="mt-4 text-ink-muted">
                {p.quote.name}, {p.quote.role}
              </figcaption>
            </figure>
          )}
        </article>
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {(skills.length > 0 || p.extraStack?.length) && (
            <div className="panel p-6">
              <p className="label">{COPY.panel.stack}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <li key={s.id} className="chip !text-ink">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: CLUSTERS[s.cluster].color }} />
                    {s.label}
                  </li>
                ))}
                {p.extraStack?.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {service && (
            <Link href={`/${service.slug}`} className="panel group flex items-center justify-between gap-4 p-6 transition-colors hover:border-line-strong">
              <span>
                <span className="label block">{C.related}</span>
                <span className="mt-2 block text-lg">{service.h1}</span>
              </span>
              <ArrowRight size={18} aria-hidden="true" className="shrink-0 transition group-hover:translate-x-1" />
            </Link>
          )}
        </aside>
      </div>

      <section className="container pb-24" aria-labelledby="more-projects">
        <SectionTitle id="more-projects">{C.more}</SectionTitle>
        <ul className="grid gap-5 md:grid-cols-3">
          {more.map((x) => (
            <ProjectCard key={x.id} project={x} />
          ))}
        </ul>
      </section>
      <CtaBand />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: p.label,
          description: p.description,
          url: `${SITE.url}/projects/${p.id}`,
          creator: { '@id': `${SITE.url}/#person` },
          ...(p.image && !p.placeholder && { image: `${SITE.url}${p.image}` }),
          keywords: skills.map((s) => s.label).join(', '),
        }}
      />
    </>
  );
}
