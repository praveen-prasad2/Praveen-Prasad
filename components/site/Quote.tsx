'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { Zig } from './doodles';
import useIsoLayoutEffect from '@/lib/useIsoLayoutEffect';
import { REDUCED_OK } from '@/lib/motion';
import data from '@/data/portfolio.json';

const ZIGS: React.CSSProperties[] = [
  { left: '6%', top: '14%', animationDelay: '0s' },
  { left: '18%', top: '6%', animationDelay: '.6s' },
  { right: '8%', top: '10%', animationDelay: '1.1s' },
  { left: '13%', top: '42%', animationDelay: '.3s' },
  { right: '15%', top: '36%', animationDelay: '1.6s' },
  { left: '4%', top: '64%', animationDelay: '.9s' },
  { right: '5%', top: '58%', animationDelay: '.2s' },
  { left: '30%', bottom: '8%', animationDelay: '1.3s' },
  { right: '26%', bottom: '12%', animationDelay: '.7s' },
];

/** The lead testimonial is written out in red as you scroll; the other two sit on taped notes. */
export default function Quote() {
  const root = useRef<HTMLElement>(null);
  const [lead, ...rest] = data.testimonials;

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      REDUCED_OK,
      () => {
        gsap.fromTo(
          '.qw',
          { clipPath: 'inset(-20% 100% -30% 0)' },
          {
            clipPath: 'inset(-20% -8% -30% 0)',
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: { trigger: '.quote-lead', start: 'top 78%', end: 'bottom 48%', scrub: true },
          }
        );
        gsap.from('.quote-lead + figcaption', {
          autoAlpha: 0,
          x: -20,
          duration: 0.8,
          scrollTrigger: { trigger: '.quote-lead + figcaption', start: 'top 85%' },
        });
        gsap.utils.toArray<HTMLElement>('.note').forEach((note, i) => {
          gsap.from(note, {
            y: 120,
            rotate: i % 2 ? 14 : -14,
            autoAlpha: 0,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: { trigger: note, start: 'top 92%' },
          });
        });
      },
      el
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="quote" aria-labelledby="quote-title">
      <h2 id="quote-title" className="sr-only">
        What people say
      </h2>
      {ZIGS.map((style, i) => (
        <Zig key={i} style={style} />
      ))}

      <figure>
        <blockquote className="quote-lead">
          <p>
            &ldquo;
            {lead.quote.split(' ').map((word, i, words) => (
              <span key={i}>
                <span className="qw">{word}</span>
                {i < words.length - 1 ? ' ' : null}
              </span>
            ))}
            &rdquo;
          </p>
        </blockquote>
        <figcaption>
          — {lead.name}, {lead.role.toLowerCase()} of {lead.company}
        </figcaption>
      </figure>

      <div className="notes">
        {rest.map((t) => (
          <figure className="note" key={t.id}>
            <blockquote>
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="label">
              <b>{t.name}</b>
              {t.role}, {t.company}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
