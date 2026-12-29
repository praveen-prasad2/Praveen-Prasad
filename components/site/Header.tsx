import Link from 'next/link';
import { HOME, LABELS, NAV, PERSON } from '@/content/content';
import { buttonClass } from '@/components/ui/button';
import HeaderBar from './HeaderBar';
import MobileMenu from './MobileMenu';

/** Moves a part down to the middle of the compact bar. */
const COMPACT = 'transition-transform duration-200 ease-out group-data-[compact]/bar:translate-y-[7px]';

export default function Header() {
  return (
    <HeaderBar>
      <div className="container flex h-[68px] items-center justify-between gap-3">
        <Link
          href="/"
          aria-label={LABELS.home}
          className={`${COMPACT} origin-left whitespace-nowrap py-2 font-display text-[1.05rem] font-semibold tracking-[-0.02em] group-data-[compact]/bar:scale-90 sm:text-[1.3rem]`}
        >
          {PERSON.name}
        </Link>
        <div className="flex items-center gap-2 md:gap-8">
          <nav aria-label={LABELS.mainNav} className={`${COMPACT} hidden md:block`}>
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
          <div className={`${COMPACT} origin-right group-data-[compact]/bar:scale-[0.88]`}>
            <Link href={HOME.cta.primary.href} className={buttonClass('primary', 'h-11 px-3 text-[15px] sm:px-5 sm:text-[16px]')}>
              {HOME.cta.primary.label}
            </Link>
          </div>
          <MobileMenu items={NAV} menuLabel={LABELS.menu} navLabel={LABELS.mainNav} />
        </div>
      </div>
    </HeaderBar>
  );
}
