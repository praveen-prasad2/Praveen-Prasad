'use client';

import { useEffect, useRef } from 'react';

const PINNED = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference) and (scripting: enabled)';
const CALM = '(prefers-reduced-motion: reduce)';

/**
 * Runs the "How I build" section. Wide screens load the scroll story (GSAP, ScrollTrigger, Lenis) once the
 * page is ready; small screens only get an observer that plays each step once. With reduced motion, nothing.
 */
export default function HowMotion({ className, children, ...rest }: React.ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const pinned = matchMedia(PINNED);
    const calm = matchMedia(CALM);
    let stop = () => {};

    const start = () => {
      stop();
      stop = () => {};
      if (calm.matches) return;
      if (pinned.matches) {
        let live = true;
        let undo = () => {};
        stop = () => {
          live = false;
          undo();
        };
        import('./scrollStory')
          .then((m) => document.fonts.ready.then(() => live && (undo = m.scrollStory(el))))
          // Could not load: fall back to the four stacked steps.
          .catch(() => live && el.classList.add('is-plain'));
        return;
      }
      el.dataset.motion = 'steps';
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add('seen');
            io.unobserve(e.target);
          }),
        { threshold: 0.4 }
      );
      el.querySelectorAll('.step-visual').forEach((v) => {
        // Already scrolled past: leave it finished.
        if (v.getBoundingClientRect().bottom < 0) v.classList.add('seen');
        else io.observe(v);
      });
      stop = () => {
        io.disconnect();
        delete el.dataset.motion;
      };
    };

    start();
    pinned.addEventListener('change', start);
    calm.addEventListener('change', start);
    return () => {
      pinned.removeEventListener('change', start);
      calm.removeEventListener('change', start);
      stop();
    };
  }, []);

  return (
    <section ref={ref} className={`how ${className ?? ''}`} data-step="0" {...rest}>
      {children}
    </section>
  );
}
