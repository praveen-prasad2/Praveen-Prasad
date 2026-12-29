'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { COPY, PERSON } from '@/data/network';
import { useNetwork, type View } from '@/lib/store';
import { cn } from '@/lib/cn';

/** The site mark: a node with its outer ring. */
export function NodeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="5.5" fill="#FB923C" />
      <circle cx="16" cy="16" r="10" fill="none" stroke="#FB923C" strokeOpacity="0.55" strokeWidth="1.2" />
      <circle cx="4" cy="7" r="2" fill="#3B82F6" />
      <circle cx="28" cy="9" r="2" fill="#34D399" />
      <circle cx="9" cy="28" r="2" fill="#A78BFA" />
      <path d="M5.5 8.3 11.6 13M26.3 10.2 20.6 13.4M10.2 26.4l3-5.1" stroke="#E7E5E4" strokeOpacity="0.35" strokeWidth="1" />
    </svg>
  );
}

/** Network view / Classic view. The choice is remembered for the next visit. */
export function ViewToggle({ className }: { className?: string }) {
  const view = useNetwork((s) => s.view);
  const setView = useNetwork((s) => s.setView);
  const choose = (v: View) => {
    if (v === view) return;
    document.documentElement.dataset.view = v;
    document.documentElement.classList.add('boot-skip');
    try {
      localStorage.setItem('view', v);
    } catch {}
    setView(v);
  };
  return (
    <div role="group" aria-label={COPY.header.viewLabel} className={cn('flex rounded-panel border border-line bg-void/80 p-0.5', className)}>
      {(['network', 'classic'] as View[]).map((v) => (
        <button
          key={v}
          type="button"
          aria-pressed={view === v}
          onClick={() => choose(v)}
          className={cn('rounded-[6px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors', view === v ? 'bg-ink text-void' : 'text-ink-muted hover:text-ink')}
        >
          {v === 'network' ? COPY.header.network : COPY.header.classic}
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const home = usePathname() === '/';
  const view = useNetwork((s) => s.view);
  const sound = useNetwork((s) => s.sound);
  const mode = useNetwork((s) => s.mode);
  const set = useNetwork((s) => s.set);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const href = (h: string) => (home ? h : `/${h}`);
  const solid = (scrolled || open || !home) && mode !== 'explore';

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300', solid ? 'border-line bg-void/95' : 'border-transparent')}>
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <NodeMark className="h-7 w-7" />
          <span className="font-display text-[17px] leading-none tracking-tight">{PERSON.name}</span>
        </Link>

        <nav aria-label={COPY.header.menu} className={cn('hidden items-center gap-7 lg:flex', mode === 'explore' && 'lg:hidden')}>
          {COPY.header.nav.map((l) => (
            <a key={l.href} href={href(l.href)} className="label transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {home && view === 'network' && (
            <button
              type="button"
              onClick={() => set({ sound: !sound })}
              aria-pressed={sound}
              aria-label={sound ? COPY.header.soundOn : COPY.header.soundOff}
              title={sound ? COPY.header.soundOn : COPY.header.soundOff}
              className="grid h-9 w-9 place-items-center rounded-panel border border-line text-ink-muted transition-colors hover:text-ink"
            >
              {sound ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
            </button>
          )}
          {home && <ViewToggle className="hidden sm:flex" />}
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-panel border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? COPY.header.close : COPY.header.menu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={COPY.header.menu} className="container border-t border-line pb-6 pt-4 lg:hidden">
          <ul className="space-y-1">
            {COPY.header.nav.map((l) => (
              <li key={l.href}>
                <a href={href(l.href)} onClick={() => setOpen(false)} className="block py-2 font-display text-2xl">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {home && <ViewToggle className="mt-4 inline-flex sm:hidden" />}
        </nav>
      )}
    </header>
  );
}
