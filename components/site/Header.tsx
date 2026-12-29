import Link from 'next/link';
import { HOME, LABELS, NAV, PERSON } from '@/content/content';
import { buttonClass } from '@/components/ui/button';
import MobileMenu from './MobileMenu';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas">
      <div className="container flex h-[68px] items-center justify-between gap-3">
        <Link href="/" aria-label={LABELS.home} className="whitespace-nowrap py-2 font-display text-[1.05rem] font-semibold tracking-[-0.02em] sm:text-[1.3rem]">
          {PERSON.name}
        </Link>
        <div className="flex items-center gap-2 md:gap-8">
          <nav aria-label={LABELS.mainNav} className="hidden md:block">
            <ul className="flex gap-7 text-[17px]">
              {NAV.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="py-3 text-ink-muted transition-colors duration-200 hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href={HOME.cta.primary.href} className={buttonClass('primary', 'h-11 px-3 text-[15px] sm:px-5 sm:text-[16px]')}>
            {HOME.cta.primary.label}
          </Link>
          <MobileMenu items={NAV} menuLabel={LABELS.menu} navLabel={LABELS.mainNav} />
        </div>
      </div>
    </header>
  );
}
