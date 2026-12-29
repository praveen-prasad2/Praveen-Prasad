import { PAGES } from '@/content/content';
import { POSTS } from '@/content/blog';
import { pageMetadata } from '@/lib/seo';
import { CtaBand, PageHero, PostCard } from '@/components/ui/Page';

const C = PAGES.blog;

export const metadata = pageMetadata({ title: C.title, description: C.description, path: '/blog' });

export default function BlogPage() {
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero crumbs={[{ name: C.h1, href: '/blog' }]} title={C.h1} lead={C.lead} />
      <section className="container pb-24" aria-label={C.h1}>
        <ul className="grid gap-10 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard heading="h2" key={post.slug} post={post} />
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
