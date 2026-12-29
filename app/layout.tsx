import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import AskTheNetwork from '@/components/ui/AskTheNetwork'
import Cursor from '@/components/ui/Cursor'
import Footer from '@/components/ui/Footer'
import Header from '@/components/ui/Header'
import { JsonLd } from '@/components/ui/JsonLd'
import SmoothScroll from '@/components/ui/SmoothScroll'
import { COPY, PERSON, SITE } from '@/data/network'
import { EXPERIENCE_NODES } from '@/lib/graph'
import { OG_IMAGE } from '@/lib/seo'

import './globals.css'

// Clash Display (Fontshare, ITF Free Font License), self-hosted: one weight, 15 KB.
const display = localFont({ src: './fonts/ClashDisplay-Semibold.woff2', weight: '600', variable: '--font-display', display: 'swap' })
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: '%s' },
  description: SITE.description,
  applicationName: PERSON.name,
  authors: [{ name: PERSON.name, url: SITE.url }],
  creator: PERSON.name,
  keywords: SITE.keywords,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', siteName: PERSON.name, title: SITE.title, description: SITE.description, locale: SITE.locale, images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: SITE.title, description: SITE.description, images: [OG_IMAGE.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  icons: { icon: '/icon.svg' },
}

export const viewport: Viewport = { themeColor: SITE.themeColor, colorScheme: 'dark' }

/**
 * Runs before first paint. Picks the view (a saved choice, else Classic on phones and Network elsewhere)
 * and, for the Network view with motion allowed, turns on the CSS loader. Repeat visits get a Skip button.
 */
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{var v=localStorage.getItem('view');if(v!=='network'&&v!=='classic')v=innerWidth<768?'classic':'network';d.dataset.view=v;var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(v==='network'&&!rm&&location.pathname==='/'){d.classList.add('boot-network');if(localStorage.getItem('visited'))d.classList.add('boot-repeat');localStorage.setItem('visited','1')}}catch(e){d.dataset.view='network'}})()`

const current = EXPERIENCE_NODES.find((n) => n.year?.includes('Present'))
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
      image: `${SITE.url}/opengraph-image`,
      address: { '@type': 'PostalAddress', addressRegion: PERSON.region, addressCountry: 'IN' },
      ...(current?.org && { worksFor: { '@type': 'Organization', name: current.org } }),
      alumniOf: { '@type': 'EducationalOrganization', name: PERSON.alumniOf },
      knowsAbout: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Supabase', 'AI agents', 'Retrieval-augmented generation', 'SaaS'],
      sameAs: [PERSON.links.linkedin, PERSON.links.github, ...PERSON.sameAs],
    },
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: PERSON.name, publisher: { '@id': `${SITE.url}/#person` }, inLanguage: 'en-IN' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <a href="#main" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-panel bg-ink px-4 py-2 text-sm font-semibold text-void transition focus:translate-y-0">
          {COPY.labels.skip}
        </a>
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <AskTheNetwork />
        <Cursor />
        <JsonLd data={schema} />
      </body>
    </html>
  )
}
