import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { HOME, PAGES, SITE, getProject } from '@/content/content';
import { POSTS } from '@/content/blog';
import { SERVICE_PAGES, type ServicePage } from '@/content/service-pages';
import { JsonLd } from './JsonLd';
import { buttonClass } from './button';
import { CtaBand, FaqList, PageHero, PostCard, ProjectCard, SectionTitle } from './Page';

const C = PAGES.service;

/** The shared layout for the service landing pages. */
export default function ServicePageView({ page }: { page: ServicePage }) {
  const projects = page.projects
    .map(getProject)
    .filter((p) => !!p)
    .sort((a, b) => Number(!!b.image) - Number(!!a.image));
  const posts = page.posts.map((slug) => POSTS.find((p) => p.slug === slug)).filter((p) => !!p);
  const others = SERVICE_PAGES.filter((s) => s.slug !== page.slug);

  return (
    <>
      <PageHero crumbs={[{ name: page.h1, href: `/${page.slug}` }]} title={page.h1} lead={page.intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={HOME.cta.primary.href} className={buttonClass('primary')}>
            {HOME.cta.primary.label}
          </Link>
          <a href="#how-it-works" className={buttonClass('secondary')}>
            {C.steps}
          </a>
        </div>
      </PageHero>

      <div className="container grid gap-12 pb-20 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
        <article className="prose-page max-w-read [&>section:first-child>h2]:mt-0">
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.bullets && (
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
        <nav className="lg:sticky lg:top-28 lg:self-start" aria-label={C.others}>
          <p className="font-semibold">{C.others}</p>
          <ul className="mt-2">
            {others.map((s) => (
              <li key={s.slug} className="border-t border-line">
                <Link href={`/${s.slug}`} className="flex items-center justify-between gap-3 py-3 hover:underline">
                  {s.h1} <ArrowRight size={17} aria-hidden="true" className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <section id="how-it-works" className="section border-t border-line bg-surface" aria-labelledby="steps-title">
        <div className="container">
          <SectionTitle id="steps-title">{C.steps}</SectionTitle>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {page.steps.map((step) => (
              <li key={step.title} className="border-t-2 border-ink pt-4">
                <h3 className="text-[1.3rem]">{step.title}</h3>
                <p className="mt-2 text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section border-t border-line" aria-labelledby="related-projects">
          <div className="container">
            <SectionTitle id="related-projects">{C.projects}</SectionTitle>
            <ul className="grid gap-10 md:grid-cols-2">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section border-t border-line" aria-labelledby="service-faq">
        <div className="container max-w-4xl">
          <SectionTitle id="service-faq">{C.faq}</SectionTitle>
          <FaqList items={page.faq} />
        </div>
      </section>

      {posts.length > 0 && (
        <section className="section border-t border-line" aria-labelledby="related-posts">
          <div className="container">
            <SectionTitle id="related-posts">{C.posts}</SectionTitle>
            <ul className="grid gap-10 md:grid-cols-2">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: page.h1,
          description: page.metaDescription,
          url: `${SITE.url}/${page.slug}`,
          provider: { '@id': `${SITE.url}/#person` },
          areaServed: { '@type': 'State', name: 'Kerala' },
        }}
      />
    </>
  );
}
