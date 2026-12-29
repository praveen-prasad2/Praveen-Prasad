import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { COPY, SITE } from '@/data/network';
import { POSTS } from '@/content/blog';
import { SERVICE_PAGES, type ServicePage } from '@/content/service-pages';
import { getProject } from '@/lib/graph';
import { JsonLd } from './JsonLd';
import { buttonClass } from './button';
import { CtaBand, FaqList, PageHero, PostCard, ProjectCard, SectionTitle } from './Page';

const C = COPY.pages.service;

/** The shared layout for the service landing pages. */
export default function ServicePageView({ page }: { page: ServicePage }) {
  const projects = page.projects.map(getProject).filter((p) => !!p);
  const posts = page.posts.map((slug) => POSTS.find((p) => p.slug === slug)).filter((p) => !!p);
  const others = SERVICE_PAGES.filter((s) => s.slug !== page.slug);

  return (
    <>
      <PageHero crumbs={[{ name: page.h1, href: `/${page.slug}` }]} label={page.eyebrow} title={page.h1} lead={page.intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/#contact" className={buttonClass('primary')}>
            {C.cta} <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a href="#how-it-works" className={buttonClass('secondary')}>
            {C.how}
          </a>
        </div>
      </PageHero>

      <div className="container grid gap-12 pb-20 lg:grid-cols-[1.4fr_.6fr]">
        <article className="prose-network">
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
        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label={C.others}>
          <div className="panel p-6">
            <p className="label">{C.others}</p>
            <ul className="mt-4 space-y-3">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`} className="group flex items-center justify-between gap-3 text-ink">
                    {s.h1} <ArrowRight size={15} aria-hidden="true" className="shrink-0 transition group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section id="how-it-works" className="section" aria-labelledby="steps-title">
        <div className="container">
          <SectionTitle id="steps-title">{C.steps}</SectionTitle>
          <ol className="grid gap-5 md:grid-cols-3">
            {page.steps.map((step, i) => (
              <li key={step.title} className="panel p-6">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-ai font-mono text-sm text-ai">{i + 1}</span>
                <h3 className="mt-5 text-xl">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section" aria-labelledby="related-projects">
          <div className="container">
            <SectionTitle id="related-projects">{C.projects}</SectionTitle>
            <ul className="grid gap-5 md:grid-cols-3">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="service-faq">
        <div className="container max-w-4xl">
          <SectionTitle id="service-faq">{C.faq}</SectionTitle>
          <FaqList items={page.faq} />
        </div>
      </section>

      {posts.length > 0 && (
        <section className="section" aria-labelledby="related-posts">
          <div className="container">
            <SectionTitle id="related-posts">{C.posts}</SectionTitle>
            <ul className="grid gap-5 md:grid-cols-2">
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
