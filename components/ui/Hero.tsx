'use client';

import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import { COPY, PERSON } from '@/data/network';
import { useNetwork } from '@/lib/store';
import { cn } from '@/lib/cn';
import StaticNetwork from '@/components/network/StaticNetwork';
import MagneticButton from './MagneticButton';

/**
 * The hero. In Network view the live network sits behind it (shifted right of the text) and the
 * pointer passes through the text to the nodes. In Classic view, and until the 3D scene is ready,
 * a static drawing of the same network stands in.
 */
export default function Hero() {
  const view = useNetwork((s) => s.view);
  const mode = useNetwork((s) => s.mode);
  const ready = useNetwork((s) => s.ready);
  const set = useNetwork((s) => s.set);
  const setView = useNetwork((s) => s.setView);
  const renderer = useNetwork((s) => s.renderer);
  const live = view === 'network';

  const explore = () => {
    if (!live) {
      document.documentElement.dataset.view = 'network';
      try {
        localStorage.setItem('view', 'network');
      } catch {}
      setView('network');
    }
    window.scrollTo({ top: 0 });
    set({ mode: 'explore' });
  };

  return (
    <section id="top" data-stage-through className="pointer-events-none relative z-10 flex min-h-[100svh] items-center overflow-hidden" aria-labelledby="hero-title">
      {/* Stand-in network: always in Classic view, and in Network view until the live scene is up. */}
      <div
        aria-hidden={live}
        className={cn(
          'absolute inset-y-0 right-[-12%] flex w-[78%] items-center transition-opacity duration-700 max-lg:inset-x-0 max-lg:right-0 max-lg:top-[42%] max-lg:w-full',
          live && ready ? 'opacity-0' : 'opacity-70'
        )}
      >
        <StaticNetwork className="h-full max-h-[760px] w-full" />
      </div>

      <div className={cn('container relative pb-24 pt-28 transition-opacity duration-500', mode === 'explore' && 'pointer-events-none opacity-0')}>
        <p className="label">{COPY.hero.label}</p>
        <h1 id="hero-title" className="mt-6 max-w-[14ch] text-[clamp(2.9rem,7.6vw,7.2rem)] leading-[0.95] tracking-[-0.035em]">
          {COPY.hero.headline} <span className="block text-ink-faint">{COPY.hero.sub}</span>
        </h1>
        <p className="lead mt-7 max-w-md">{COPY.hero.intro}</p>
        <div className="pointer-events-auto mt-9 flex flex-wrap gap-3">
          <MagneticButton onClick={explore}>
            {COPY.hero.explore} <ArrowRight size={17} aria-hidden="true" />
          </MagneticButton>
          <MagneticButton href={PERSON.resumeUrl} variant="secondary">
            {COPY.hero.resume} <ArrowDownToLine size={17} aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>

      <p className={cn('label absolute inset-x-0 bottom-8 text-center transition-opacity duration-500', mode === 'explore' && 'opacity-0')}>
        {!live ? COPY.hero.classicHint : renderer === '2d' ? COPY.hero.hintTouch : COPY.hero.hint}
      </p>
    </section>
  );
}
