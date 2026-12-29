'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { COPY, CONTACT_LINKS, PERSON } from '@/data/network';
import { EDGE_COUNT, NODE_COUNT } from '@/lib/graph';
import { firedCount } from '@/lib/signals';
import { SERVICE_PAGES } from '@/content/service-pages';
import { NodeMark } from './Header';

/** Signals fired this visit, counting up live. */
function SignalCount() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN(firedCount()), 250);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums text-ink">{n.toLocaleString('en-US')}</span>;
}

export default function Footer() {
  const s = COPY.footer.stats;
  return (
    <footer className="relative z-10 border-t border-line bg-void">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <NodeMark className="h-8 w-8" />
            <span className="font-display text-xl">{PERSON.name}</span>
          </Link>
          <p className="mt-6 font-mono text-[12px] text-ink-muted" aria-live="off">
            {s.nodes}: <span className="text-ink">{NODE_COUNT}</span> · {s.connections}: <span className="text-ink">{EDGE_COUNT}</span> · {s.signals}: <SignalCount />
          </p>
        </div>
        <ul className="space-y-2 text-[15px]" aria-label={COPY.labels.links}>
          {CONTACT_LINKS.map((c) => (
            <li key={c.label}>
              <a href={c.href} {...(c.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="group inline-flex gap-3">
                <span className="label w-20">{c.label}</span>
                <span className="group-hover:underline group-hover:underline-offset-4">{c.value}</span>
              </a>
            </li>
          ))}
        </ul>
        <nav aria-label={COPY.footer.more}>
          <ul className="space-y-2 text-[15px] text-ink-muted">
            <li>
              <Link href="/projects" className="hover:text-ink">
                {COPY.footer.projects}
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-ink">
                {COPY.footer.blog}
              </Link>
            </li>
            {SERVICE_PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="hover:text-ink">
                  {p.h1}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container border-t border-line py-6">
        <p className="font-mono text-[11px] text-ink-faint">
          © {new Date().getFullYear()} · {COPY.footer.credit}
        </p>
      </div>
    </footer>
  );
}
