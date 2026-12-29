'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { Menu } from 'lucide-react';
import type { Link as NavLink } from '@/content/content';

/** Small-screen menu on native <details>, so it opens without JavaScript. The script only closes it again. */
export default function MobileMenu({ items, menuLabel, navLabel }: { items: NavLink[]; menuLabel: string; navLabel: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => ref.current?.removeAttribute('open');
  return (
    <details
      ref={ref}
      className="group md:hidden"
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !ref.current?.open) return;
        close();
        ref.current.querySelector('summary')?.focus();
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-control border-[1.5px] border-line-strong bg-surface transition-transform duration-200 ease-out group-data-[compact]/bar:translate-y-[7px] group-data-[compact]/bar:scale-[0.88] [&::-webkit-details-marker]:hidden">
        <Menu size={20} aria-hidden="true" />
        <span className="sr-only">{menuLabel}</span>
      </summary>
      <nav aria-label={navLabel} className="absolute inset-x-0 top-full border-b border-line bg-surface">
        <ul className="container py-3">
          {items.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={close} className="block py-3 text-[1.2rem] font-medium">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
