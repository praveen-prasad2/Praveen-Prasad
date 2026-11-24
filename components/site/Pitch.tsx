'use client';

import { useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import RollText from './RollText';
import Split from './Split';
import useIsoLayoutEffect from '@/lib/useIsoLayoutEffect';
import { REDUCED_OK, revealCommon } from '@/lib/motion';
import data from '@/data/portfolio.json';

const WORDS = ['Web apps', 'Interfaces', 'Next.js', 'React', 'Node.js', 'Backends', 'WordPress', 'Shopify', 'Automations', 'n8n'];

/** About: the copy stays put while a column of what I build scrolls past, sharp only at the centre. */
export default function Pitch() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      REDUCED_OK,
      () => {
        revealCommon(el);
        const items = gsap.utils.toArray<HTMLElement>('.pitch-words li', el);
        const focus = () => {
          const mid = window.innerHeight / 2;
          const reach = window.innerHeight * 0.55;
          items.forEach((item) => {
            const box = item.getBoundingClientRect();
            const d = Math.min(1, Math.abs(box.top + box.height / 2 - mid) / reach);
            item.style.filter = d > 0.06 ? `blur(${(d * d * 12).toFixed(1)}px)` : '';
            item.style.opacity = (1 - d * 0.7).toFixed(2);
          });
        };
        const trigger = ScrollTrigger.create({
          trigger: '.pitch-words',
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: focus,
          onRefresh: focus,
        });
        focus();
        return () => {
          trigger.kill();
          items.forEach((item) => {
            item.style.filter = '';
            item.style.opacity = '';
          });
        };
      },
      el
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="about" className="pitch" aria-labelledby="pitch-title">
      <div className="pitch-copy">
        <h2 id="pitch-title" className="display typed" data-type="0.04">
          <Split text="I’m your person to build the whole thing" />
        </h2>
        <p data-fade>{data.about.bio}</p>
        <div className="pitch-links" data-fade>
          <a className="bracket has-roll" href={`mailto:${data.about.email}`}>
            <RollText>Put me to work</RollText>
          </a>
          <a className="bracket is-ink has-roll" href={data.about.socials[1].url} target="_blank" rel="noreferrer">
            <RollText>More on GitHub</RollText>
          </a>
        </div>
      </div>

      <ul className="pitch-words display" aria-label="What I work on">
        {WORDS.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
    </section>
  );
}
