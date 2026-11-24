'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import useIsoLayoutEffect from '@/lib/useIsoLayoutEffect';
import { REDUCED_OK } from '@/lib/motion';
import data from '@/data/portfolio.json';

const LINE = 'let’s build something good.';
const ROWS = 8;
const MARKER = ['Let’s', 'build', 'something', 'good.'];

/** Contact: a wall of handwriting with the message scrawled over it in marker. */
export default function Contact() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      REDUCED_OK,
      () => {
        gsap.from('.scrawl span', {
          xPercent: (i: number) => (i % 2 ? 8 : -8),
          autoAlpha: 0,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 80%', end: 'top 10%', scrub: true },
        });
        gsap.fromTo(
          '.mk',
          { clipPath: 'inset(-20% 100% -20% -5%)' },
          {
            clipPath: 'inset(-20% -5% -20% -5%)',
            duration: 0.7,
            stagger: 0.28,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: '.contact-words', start: 'top 70%' },
          }
        );
        gsap.from('.contact-foot > *', {
          y: 30,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.contact-foot', start: 'top 95%' },
        });
      },
      el
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="contact" className="contact" aria-labelledby="contact-title">
      <div className="scrawl" aria-hidden="true">
        {Array.from({ length: ROWS }, (_, i) => (
          <span key={i} style={{ paddingLeft: `${(i * 37) % 9}vw` }}>
            {LINE} {LINE} {LINE}
          </span>
        ))}
      </div>

      <h2 id="contact-title" className="contact-words">
        <span className="sr-only">Let&rsquo;s build something good. Get in touch.</span>
        {MARKER.map((word, i) => (
          <span key={word} className={`mk mk-${i + 1}`} aria-hidden="true">
            {word}
          </span>
        ))}
      </h2>

      <div className="contact-foot">
        <a className="contact-mail display" href={`mailto:${data.about.email}`}>
          {data.about.email}
        </a>
        <p>
          Based in Kerala, India. Tell me about your website, app, or workflow, and let&rsquo;s see what we can build.
        </p>
      </div>
    </section>
  );
}
