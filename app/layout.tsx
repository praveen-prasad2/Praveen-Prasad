import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Figtree } from 'next/font/google'
import Footer from '@/components/site/Footer'
import Header from '@/components/site/Header'
import { JsonLd } from '@/components/ui/JsonLd'
import { JOBS, LABELS, PERSON, SITE, SOCIALS, STACK } from '@/content/content'
import { pageMetadata } from '@/lib/seo'

import './globals.css'

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-display', display: 'swap' })
const sans = Figtree({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  ...pageMetadata({ title: SITE.title, description: SITE.description, path: '/' }),
  metadataBase: new URL(SITE.url),
  applicationName: PERSON.name,
  authors: [{ name: PERSON.name, url: SITE.url }],
  creator: PERSON.name,
  keywords: SITE.keywords,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  icons: { icon: '/icon.svg' },
}

export const viewport: Viewport = { themeColor: SITE.themeColor, colorScheme: 'light' }

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE.url}/#person`,
      name: PERSON.name,
      jobTitle: PERSON.role,
      description: SITE.description,
      url: SITE.url,
      email: `mailto:${PERSON.email}`,
      ...(PERSON.photo && { image: `${SITE.url}${PERSON.photo}` }),
      address: { '@type': 'PostalAddress', addressRegion: PERSON.region, addressCountry: 'IN' },
      worksFor: { '@type': 'Organization', name: JOBS[0].orgFull },
      alumniOf: { '@type': 'EducationalOrganization', name: PERSON.education.school },
      knowsAbout: STACK.flatMap((s) => s.items),
      sameAs: SOCIALS.map((s) => s.href),
    },
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: PERSON.name, publisher: { '@id': `${SITE.url}/#person` }, inLanguage: 'en-IN' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" data-print-hide className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-control bg-ink px-4 py-2 font-semibold text-white transition-transform focus:translate-y-0">
          {LABELS.skip}
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={schema} />
      </body>
    </html>
  )
}
