import type { Metadata } from 'next';
import { PERSON, SITE } from '@/data/network';

/** The site-wide share image (app/opengraph-image.tsx): a dark render of the network with Praveen's name. */
export const OG_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: `${PERSON.name} — ${PERSON.role} in Kerala: a network of his skills, projects and experience` };

/**
 * Page metadata with a canonical URL and matching Open Graph / Twitter tags. The image is passed
 * explicitly because a page's own `openGraph` replaces the parent's rather than merging with it.
 */
export function pageMetadata({ title, description, path, type = 'website' }: { title: string; description: string; path: string; type?: 'website' | 'article' }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, title, description, siteName: PERSON.name, locale: SITE.locale, images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}
