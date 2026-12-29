import Link from 'next/link';
import { FOOTER_LINKS, LABELS } from '@/content/content';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container flex flex-col gap-6 py-10 text-[16px] text-ink-muted lg:flex-row lg:items-center lg:justify-between">
        <p>{LABELS.credit}</p>
        <nav aria-label={LABELS.footerNav}>
          <ul className="flex flex-wrap gap-x-6">
            {FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-2 transition-colors duration-200 hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
