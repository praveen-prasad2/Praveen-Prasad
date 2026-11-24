'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import Split from './Split';
import useIsoLayoutEffect from '@/lib/useIsoLayoutEffect';
import { REDUCED_OK, revealCommon } from '@/lib/motion';
import data from '@/data/portfolio.json';

const [current, previous] = data.experiences;
const company = (c: string) => c.split(',')[0];
const city = (c: string) => c.split(',')[1]?.trim();
const [hometown, state] = data.about.location.split(',').map((s) => s.trim());

/** Answers are built from portfolio.json so the facts live in one place. */
const QUESTIONS: [string, string][] = [
  [
    'What do you actually build?',
    'Websites, web applications, and workflow automations. Mostly with React, Next.js, TypeScript, and Node.js, plus WordPress and Shopify when they are the right fit.',
  ],
  [
    'How long have you been at it?',
    `Since ${previous.period.split(' - ')[0]}. I started as a ${previous.title.toLowerCase()} at ${company(previous.company)} in ${city(previous.company)}, and since ${current.period.split(' - ')[0]} I have been a ${current.title} at ${company(current.company)}.`,
  ],
  [
    'Frontend or backend?',
    'Both. I build the interface people use and the APIs, data, and integrations behind it, with Node.js, Express, and MongoDB on the server side.',
  ],
  [
    'What can you help me with?',
    'Custom web apps, interfaces built from your designs, WordPress sites your team can update, Shopify storefronts, n8n automations, and a second pair of eyes on architecture and code.',
  ],
  [
    'Where are you based?',
    `${hometown}, ${state}, India. I work with teams across India, and I have built for clients outside it too.`,
  ],
  [
    'What else are you building?',
    'I co-founded Duoph Technologies, I founded ProductShare, and a new venture called Orbit is taking shape.',
  ],
];

export default function Faq() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      REDUCED_OK,
      () => {
        revealCommon(el);
        gsap.utils.toArray<HTMLElement>('.faq-item', el).forEach((item) => {
          gsap.from(item.children, {
            y: 40,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 88%' },
          });
        });
      },
      el
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="faq" className="faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className="faq-title display" data-split>
        <Split text="Before" />
        <br />
        <Split text="you" />
        <br />
        <Split text="ask..." />
      </h2>
      <ol className="faq-list">
        {QUESTIONS.map(([q, a], i) => (
          <li className="faq-item" key={q}>
            <small>0{i + 1}</small>
            <h3 className="display">{q}</h3>
            <p>{a}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
