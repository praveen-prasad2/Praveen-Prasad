'use client';

import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import useIsoLayoutEffect from '@/lib/useIsoLayoutEffect';

const SEEN_KEY = 'pp-intro-seen';
const QUOTE = ['Make it work, make it right,', 'make it fast.'];
const AUTHOR = 'Kent Beck';

/*
 * A golden rectangle, 89 × 144, cut into Fibonacci squares, with the quarter-circle spiral
 * running through them. Every stroke uses pathLength=1 so it can be drawn by dashoffset.
 */
const FRAME = 'M0 0 H89 V144 H0 Z';
const CUTS = [
  'M0 55 H89',
  'M55 0 V55',
  'M55 34 H89',
  'M68 34 V55',
  'M55 42 H68',
  'M63 34 V42',
  'M63 39 H68',
  'M65 39 V42',
];
const SPIRAL =
  'M89 144 A89 89 0 0 1 0 55 A55 55 0 0 1 55 0 A34 34 0 0 1 89 34 A21 21 0 0 1 68 55 A13 13 0 0 1 55 42 A8 8 0 0 1 63 34 A5 5 0 0 1 68 39 A3 3 0 0 1 65 42';

/** Loader: the golden spiral draws itself while a quote types out, then the camera dives into the spiral. */
export default function Intro({ onReveal }: { onReveal: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === '1';
    } catch {}

    const reveal = () => {
      html.classList.remove('is-loading');
      window.dispatchEvent(new Event('site:ready'));
      onReveal();
    };

    el.style.animation = 'none';
    if (reduce) {
      reveal();
      setDone(true);
      return;
    }

    html.classList.add('is-loading');
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      const finish = () => {
        try {
          sessionStorage.setItem(SEEN_KEY, '1');
        } catch {}
        setDone(true);
      };

      if (seen) {
        gsap.timeline({ onComplete: finish }).add(reveal, 0.05).to(el, { autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, 0);
        return;
      }

      // "loading" with dots that tick on and off.
      const dots = el.querySelector<HTMLElement>('.ld-dots');
      const tick = gsap.to({}, {
        duration: 0.35,
        repeat: -1,
        onRepeat: () => {
          if (dots) dots.textContent = '.'.repeat(((dots.textContent?.length ?? 0) + 1) % 4);
        },
      });

      // Each quote line types out character by character.
      const lines = gsap.utils.toArray<HTMLElement>('.ld-quote [data-type]', el);
      const typeLine = (line: HTMLElement) => {
        const text = line.dataset.type ?? '';
        const state = { n: 0 };
        return gsap.to(state, {
          n: text.length,
          duration: text.length * 0.035,
          ease: 'none',
          onUpdate: () => {
            line.textContent = text.slice(0, Math.round(state.n));
          },
        });
      };

      const tl = gsap.timeline({ onComplete: finish });
      tl.fromTo('.ld-frame', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' })
        .fromTo('.ld-cut', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, stagger: 0.09, ease: 'power2.out' }, 0.35)
        .fromTo('.ld-spiral', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 0.6)
        .from('.ld-label', { autoAlpha: 0, duration: 0.5, stagger: 0.1 }, 1.4)
        .from('.ld-status', { autoAlpha: 0, duration: 0.3 }, 0.2);
      let at = 0.9;
      lines.forEach((line) => {
        const t = typeLine(line);
        tl.add(t, at);
        at += t.duration() + 0.15;
      });
      tl.from('.ld-author', { autoAlpha: 0, y: 6, duration: 0.4 }, at).addLabel('dive', Math.max(at + 0.6, 3))
        .add(() => void tick.kill(), 'dive')
        .to('.ld-text, .ld-label, .ld-status', { autoAlpha: 0, duration: 0.3 }, 'dive')
        // Dive into the eye of the spiral (around 66,40 in the 89×144 box).
        .to('.ld-art', { scale: 14, transformOrigin: '74% 28%', duration: 1.1, ease: 'power3.in' }, 'dive')
        .to(el, { autoAlpha: 0, duration: 0.45, ease: 'power1.out' }, 'dive+=0.75')
        .add(reveal, 'dive+=0.7');
    }, el);

    return () => {
      ctx.revert();
      html.classList.remove('is-loading');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="intro" aria-hidden="true">
      <div className="ld-stage">
        <div className="ld-art">
          <svg viewBox="-1 -1 91 146" className="ld-svg">
            <path className="ld-frame" d={FRAME} pathLength={1} />
            {CUTS.map((d) => (
              <path key={d} className="ld-cut" d={d} pathLength={1} />
            ))}
            <path className="ld-spiral" d={SPIRAL} pathLength={1} />
          </svg>
          <span className="ld-label ld-a">a</span>
          <span className="ld-label ld-b">b</span>
          <span className="ld-label ld-phi">(a + b) / a = a / b = φ ≈ 1.618</span>
          <p className="ld-status">
            loading<span className="ld-dots" />
          </p>
        </div>
        <div className="ld-text">
          <p className="ld-quote">
            {QUOTE.map((line) => (
              <span key={line} data-type={line} />
            ))}
          </p>
          <p className="ld-author">{AUTHOR}</p>
        </div>
      </div>
    </div>
  );
}
