import type { MetadataRoute } from 'next';
import { SITE } from '@/data/network';
import { PROJECT_NODES } from '@/lib/graph';
import { SERVICE_PAGES } from '@/content/service-pages';
import { POSTS } from '@/content/blog';

/** Every public page, built from the content files so new projects and posts are included automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const latestPost = POSTS.reduce((latest, p) => (p.date > latest ? p.date : latest), POSTS[0]?.date ?? '');
  return [
    { url: SITE.url, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE.url}/projects`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...PROJECT_NODES.map((p) => ({ url: `${SITE.url}/projects/${p.id}`, lastModified: now, changeFrequency: 'yearly' as const, priority: 0.7 })),
    ...SERVICE_PAGES.map((s) => ({ url: `${SITE.url}/${s.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${SITE.url}/resume`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE.url}/blog`, lastModified: latestPost ? new Date(latestPost) : now, changeFrequency: 'weekly', priority: 0.6 },
    ...POSTS.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'yearly' as const, priority: 0.5 })),
  ];
}
