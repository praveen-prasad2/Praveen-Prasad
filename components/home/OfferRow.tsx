'use client';

import { useEffect, useRef } from 'react';
import './offers.css';

/**
 * One offer. Its demo loops while the row is hovered or focused, and plays once in view on touch screens.
 * It always finishes the round it is in, so a demo never stops halfway. Every animation in a demo has the
 * same length, which is why one `animationiteration` event marks the end of the round for all of them.
 */
export default function OfferRow({ children, className }: { children: React.ReactNode; className: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const wanted = useRef(false);

  const play = (loop: boolean) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    wanted.current = loop;
    ref.current?.classList.add('is-playing');
  };
  const rest = () => {
    wanted.current = false;
  };

  useEffect(() => {
    if (!matchMedia('(hover: none)').matches) return;
    const demo = ref.current!.querySelector('.offer-demo')!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        play(false);
        io.disconnect();
      },
      { threshold: 0.8 },
    );
    io.observe(demo);
    return () => io.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      className={className}
      onPointerEnter={(e) => e.pointerType === 'mouse' && play(true)}
      onPointerLeave={(e) => !e.currentTarget.contains(document.activeElement) && rest()}
      onFocus={(e) => e.target.matches(':focus-visible') && play(true)}
      onBlur={(e) => !e.currentTarget.matches(':hover') && rest()}
      onAnimationIteration={() => !wanted.current && ref.current?.classList.remove('is-playing')}
    >
      {children}
    </li>
  );
}
