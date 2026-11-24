'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Split from './Split';
import { STAR_PATH, wave } from './doodles';
import { glitchable } from './glitch';
import useIsoLayoutEffect from '@/lib/useIsoLayoutEffect';
import { REDUCED_OK } from '@/lib/motion';
import data from '@/data/portfolio.json';

/** Who the template greets. The first is shown before any typing starts. */
const AUDIENCE = ['first name', 'recruiter', 'founder', 'team', 'client'];

const SQUIGGLES = [
  wave(13, 30, 96, 3.2, 3),
  wave(19, 18, 88, 2.6, 7),
  wave(24, 40, 100, 2.2, 11),
  wave(78, 10, 72, 2.8, 5),
  wave(84, 26, 94, 3.4, 13),
  wave(90, 46, 100, 2.4, 17),
];

function useTypewriter(words: string[], run: boolean) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (!run || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let index = 0;
    let length = words[0].length;
    let phase: 'hold' | 'delete' | 'type' = 'hold';
    let timer = 0;

    const step = () => {
      let delay = 90;
      if (phase === 'hold') {
        phase = 'delete';
        delay = 40;
      } else if (phase === 'delete') {
        length -= 1;
        delay = 40;
        if (length === 0) {
          index = (index + 1) % words.length;
          phase = 'type';
          delay = 320;
        }
      } else {
        length += 1;
        if (length === words[index].length) {
          phase = 'hold';
          delay = 2300;
        }
      }
      setText(words[index].slice(0, length));
      timer = window.setTimeout(step, delay);
    };

    timer = window.setTimeout(step, 2600);
    return () => window.clearTimeout(timer);
  }, [run, words]);

  return text;
}

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);
  const audience = useTypewriter(AUDIENCE, ready);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(
      REDUCED_OK,
      () => {
        gsap.utils.toArray<SVGPathElement>('.squiggles path, .circled path', el).forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });

        const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
        tl.from('.hero-word .sc', { yPercent: 115, rotate: 6, duration: 1.1, stagger: 0.035 })
          .from('.code-card', { y: 120, rotate: 12, autoAlpha: 0, duration: 1.3, ease: 'expo.out' }, 0.1)
          .from('.code-card .cl', { autoAlpha: 0, x: -10, duration: 0.5, stagger: 0.05, ease: 'power2.out' }, 0.6)
          .to('.squiggles path', { strokeDashoffset: 0, duration: 1.4, stagger: 0.08, ease: 'power2.inOut' }, 0.45)
          .to('.circled path', { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 1.3)
          .from('.hero-doodle', { scale: 0, rotate: -120, duration: 0.9, stagger: 0.1, ease: 'back.out(2)' }, 1)
          .from('.hero-name, .hero-me h1', { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.1 }, 0.7);
        intro.current = tl;

        // Once the card has settled, it glitches now and then, and whenever the pointer lands on it.
        const card = el.querySelector<HTMLElement>('.code-card')!;
        let glitch: ReturnType<typeof glitchable> | null = null;
        let timer: gsap.core.Tween | null = null;
        const schedule = () => {
          timer = gsap.delayedCall(gsap.utils.random(2.8, 5.6), () => {
            glitch?.burst();
            schedule();
          });
        };
        const onEnter = () => glitch?.burst();
        tl.eventCallback('onComplete', () => {
          glitch = glitchable(card);
          glitch.burst();
          schedule();
          card.addEventListener('pointerenter', onEnter);
        });

        const out = { trigger: el, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.hw-hello, .hw-meet', { xPercent: -14, ease: 'none', scrollTrigger: out });
        gsap.to('.hero-name, .hero-me', { xPercent: 12, ease: 'none', scrollTrigger: out });
        gsap.to('.code-card', { yPercent: -12, rotate: -9, ease: 'none', scrollTrigger: out });

        return () => {
          timer?.kill();
          card.removeEventListener('pointerenter', onEnter);
          glitch?.cleanup();
          intro.current = null;
        };
      },
      el
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (ready) intro.current?.play();
  }, [ready]);

  return (
    <section ref={root} id="home" className="hero" aria-labelledby="hero-title">
      <p className="sr-only">Hello, meet {data.about.name}.</p>

      <span className="hero-word hw-hello display" aria-hidden="true">
        <Split text="Hello" decorative />
      </span>

      <p className="hero-name" aria-hidden="true">
        {'{{ '}
        {audience}
        <span className="caret" />
        {' }}'}
      </p>

      <div className="hero-visual" aria-hidden="true">
        <svg className="squiggles" viewBox="0 0 100 100" preserveAspectRatio="none">
          {SQUIGGLES.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </svg>
        <div className="code-card">
          <span className="cl">
            <span className="tok-k">const</span> praveen = {'{'}
          </span>
          <span className="cl">
            {'  '}role: <span className="tok-s">&apos;full stack developer&apos;</span>,
          </span>
          <span className="cl">
            {'  '}based:{' '}
            <span className="circled">
              <span className="tok-s">&apos;Kerala, India&apos;</span>
              <svg viewBox="0 0 120 40" preserveAspectRatio="none">
                <path d="M8 22 C 6 8, 60 2, 104 8 C 122 12, 118 34, 70 37 C 30 39, 4 34, 10 18 C 14 10, 40 6, 60 6" />
              </svg>
            </span>
            ,
          </span>
          <span className="cl">
            {'  '}stack: [<span className="tok-s">&apos;React&apos;</span>, <span className="tok-s">&apos;Next.js&apos;</span>,
          </span>
          <span className="cl">
            {'          '}
            <span className="tok-s">&apos;Node.js&apos;</span>, <span className="tok-s">&apos;n8n&apos;</span>],
          </span>
          <span className="cl">
            {'  '}builds: <span className="tok-s">&apos;sites, apps, flows&apos;</span>,
          </span>
          <span className="cl">{'};'}</span>
          <span className="cl tok-c">{'// say hi — the envelope works'}</span>
        </div>
        <svg className="hero-doodle" viewBox="0 0 24 24" style={{ left: '-9%', top: '6%' }}>
          <path d={STAR_PATH} />
        </svg>
        <svg className="hero-doodle" viewBox="0 0 24 24" style={{ right: '-6%', bottom: '10%' }}>
          <path d={STAR_PATH} />
        </svg>
      </div>

      <span className="hero-word hw-meet display" aria-hidden="true">
        <Split text="Meet" decorative />
      </span>

      <div className="hero-me">
        <h1 id="hero-title">Full stack developer in India, based in Kerala.</h1>
        <span className="hero-word display" aria-hidden="true">
          <Split text="Praveen" decorative />
        </span>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <i />
        <span>[scroll down]</span>
      </div>
    </section>
  );
}
