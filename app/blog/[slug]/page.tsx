import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { COPY, PERSON, SITE } from '@/data/network';
import { POSTS, formatDate, getPost } from '@/content/blog';
import { SERVICE_PAGES } from '@/content/service-pages';
import { pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/ui/JsonLd';
import { Breadcrumbs, CtaBand, PostCard, SectionTitle } from '@/components/ui/Page';
import RichText, { plainText } from '@/components/ui/RichText';

const C = COPY.pages.blog;
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({ title: `${post.title} | ${PERSON.name}`, description: post.description, path: `/blog/${post.slug}`, type: 'article' });
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const service = SERVICE_PAGES.find((s) => `/${s.slug}` === post.service);
  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article className="container max-w-3xl pb-16 pt-28 md:pt-36">
        <Breadcrumbs
          items={[
            { name: C.h1, href: '/blog' },
            { name: post.title, href: `/blog/${post.slug}` },
          ]}
        />
        <header>
          <p className="label">
            {post.tag} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMinutes} {C.minRead}
          </p>
          <h1 className="mt-4 text-4xl leading-[1.05] md:text-6xl">{post.title}</h1>
          <p className="lead mt-6">{post.description}</p>
          <p className="mt-6 text-sm text-ink-muted">
            {C.by}{' '}
            <Link href="/" className="text-ink link-underline">
              {PERSON.name}
            </Link>
            , {PERSON.role}, {PERSON.location}
          </p>
        </header>

        <div className="prose-network mt-10 border-t border-line pt-2">
          {post.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2>{s.heading}</h2>}
              {s.paragraphs?.map((p) => (
                <p key={p}>
                  <RichText text={p} />
                </p>
              ))}
              {s.bullets && (
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b}>
                      <RichText text={b} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {service && (
          <Link href={`/${service.slug}`} className="panel group mt-12 flex items-center justify-between gap-4 p-6 transition-colors hover:border-line-strong">
            <span>
              <span className="label block">{C.related}</span>
              <span className="mt-2 block text-lg">{service.h1}</span>
            </span>
            <ArrowRight size={20} aria-hidden="true" className="shrink-0 transition group-hover:translate-x-1" />
          </Link>
        )}
      </article>

      <section className="container pb-20" aria-labelledby="more-posts">
        <SectionTitle id="more-posts">{C.more}</SectionTitle>
        <ul className="grid gap-5 md:grid-cols-2">
          {more.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </ul>
      </section>
      <CtaBand />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          inLanguage: 'en-IN',
          url: `${SITE.url}/blog/${post.slug}`,
          mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
          image: `${SITE.url}/opengraph-image`,
          author: { '@id': `${SITE.url}/#person` },
          publisher: { '@id': `${SITE.url}/#person` },
          articleBody: post.sections
            .flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? [])])
            .filter(Boolean)
            .map((t) => plainText(t!))
            .join(' '),
        }}
      />
    </>
  );
}
