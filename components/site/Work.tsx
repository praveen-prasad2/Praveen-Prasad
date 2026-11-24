'use client';

import { useRef, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import Split from './Split';
import useIsoLayoutEffect from '@/lib/useIsoLayoutEffect';
import { REDUCED_OK, revealCommon } from '@/lib/motion';
import data from '@/data/portfolio.json';

type Card = {
  name: string;
  meta: string;
  description: string;
  stack: string[];
  href?: string;
  bg: string;
  fg: string;
};

const project = (id: string) => data.projects.find((p) => p.id === id)!;
const productShare = project('1');
const academy = project('2');
const zenith = project('3');

const CARDS: Card[] = [
  {
    name: 'ProductShare',
    meta: 'Founder',
    description: productShare.description,
    stack: productShare.technologies,
    href: productShare.link,
    bg: 'var(--red)',
    fg: 'var(--paper)',
  },
  {
    name: 'Duoph Technologies',
    meta: 'Co-founder',
    description:
      'A company I co-founded to help businesses grow through custom websites, applications, branding, digital marketing, and business automation.',
    stack: [],
    href: 'https://www.duoph.in/',
    bg: 'var(--forest)',
    fg: 'var(--paper)',
  },
  {
    name: academy.title,
    meta: 'Website + admin',
    description: academy.description,
    stack: academy.technologies,
    href: academy.link,
    bg: 'var(--cobalt)',
    fg: 'var(--paper)',
  },
  {
    name: zenith.title,
    meta: 'B2B website',
    description: zenith.description,
    stack: zenith.technologies,
    href: zenith.link,
    bg: 'var(--marigold)',
    fg: 'var(--ink)',
  },
  {
    name: 'Orbit',
    meta: 'Coming soon',
    description: 'A new venture is taking shape. More details coming soon.',
    stack: [],
    bg: 'var(--ink)',
    fg: 'var(--paper)',
  },
];

const total = String(CARDS.length).padStart(2, '0');

function CardBody({ card, index }: { card: Card; index: number }) {
  return (
    <>
      <span className="wcard-meta label">
        <span>
          {String(index + 1).padStart(2, '0')} — {card.meta}
        </span>
        {card.href && <span>{new URL(card.href).hostname.replace('www.', '')}</span>}
      </span>
      <h3 className="wcard-name display">{card.name}</h3>
      <p className="wcard-desc">{card.description}</p>
      {card.stack.length > 0 && <p className="wcard-stack label">{card.stack.join(' · ')}</p>}
      {card.href && (
        <span className="wcard-cta label">
          Visit site <ArrowUpRight size={14} />
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      )}
    </>
  );
}

/**
 * Work. Desktop: the section pins and the row of cards rides in sideways along an arc, each card tilting
 * in, straightening at the centre, and tilting away; the row leans with scroll speed.
 * Phones: the cards stack up as you scroll, the one underneath easing back.
 */
export default function Work() {
  const root = useRef<HTMLElement>(null);
  const countRef = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(REDUCED_OK, () => revealCommon(el), el);

    mm.add(
      `${REDUCED_OK} and (min-width: 861px)`,
      () => {
        el.classList.add('is-ride');
        const pin = el.querySelector<HTMLElement>('.work-pin')!;
        const track = el.querySelector<HTMLElement>('.work-track')!;
        const fill = el.querySelector<HTMLElement>('.work-progress em')!;
        const cards = gsap.utils.toArray<HTMLElement>('.wcard', el);
        const distance = () => track.scrollWidth - window.innerWidth;
        const lean = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3.out' });

        const ride = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(fill, { scaleX: self.progress });
              lean(gsap.utils.clamp(-5, 5, self.getVelocity() / -400));
              const index = Math.round(self.progress * (cards.length - 1));
              if (countRef.current) countRef.current.textContent = String(index + 1).padStart(2, '0');
            },
            onLeave: () => lean(0),
            onLeaveBack: () => lean(0),
          },
        });

        // Each card swings through an arc as it crosses the screen.
        cards.forEach((card) => {
          gsap
            .timeline({
              scrollTrigger: { trigger: card, containerAnimation: ride, start: 'left right', end: 'right left', scrub: true },
            })
            .fromTo(card, { rotate: 9, y: 80 }, { rotate: 0, y: 0, ease: 'power1.out' })
            .to(card, { rotate: -7, y: 50, ease: 'power1.in' });
        });

        gsap.fromTo(
          '.work-underline path',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: pin, start: 'top 60%' } }
        );

        return () => el.classList.remove('is-ride');
      },
      el
    );

    mm.add(
      `${REDUCED_OK} and (max-width: 860px)`,
      () => {
        const cards = gsap.utils.toArray<HTMLElement>('.wcard', el);
        cards.forEach((card, i) => {
          gsap.from(card.querySelector('.wcard-inner'), {
            y: 80,
            rotate: i % 2 ? 6 : -6,
            autoAlpha: 0,
            duration: 1,
            ease: 'expo.out',
            scrollTrigger: { trigger: card, start: 'top 92%' },
          });
          // Once the next card slides over this one, this one eases back into the pile.
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.92,
            filter: 'brightness(.9)',
            ease: 'none',
            scrollTrigger: { trigger: next, start: 'top 55%', end: 'top 18%', scrub: true },
          });
        });
      },
      el
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="work" className="work" aria-labelledby="work-title">
      <div className="work-pin">
        <div className="work-track">
          <div className="work-intro">
            <h2 id="work-title" className="work-title display" data-split>
              <Split text="Work I'm" by="words" />
              <br />
              <Split text="proud of." by="words" />
            </h2>
            <svg className="work-underline" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength={1} d="M4 16 C 80 6, 170 20, 250 10 S 360 6, 396 14" />
            </svg>
            <p className="work-hint label typed" data-type="0.025">
              <Split text="Things I founded, co-founded & built — keep scrolling →" />
            </p>
          </div>

          <ul className="work-cards">
            {CARDS.map((card, i) => (
              <li key={card.name} className="wcard" style={{ '--c': card.bg, '--t': card.fg, '--i': i } as CSSProperties}>
                {card.href ? (
                  <a className="wcard-inner" href={card.href} target="_blank" rel="noopener noreferrer">
                    <CardBody card={card} index={i} />
                  </a>
                ) : (
                  <div className="wcard-inner">
                    <CardBody card={card} index={i} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="work-progress" aria-hidden="true">
          <span className="label">
            <b ref={countRef}>01</b> / {total}
          </span>
          <i>
            <em />
          </i>
        </div>
      </div>
    </section>
  );
}
