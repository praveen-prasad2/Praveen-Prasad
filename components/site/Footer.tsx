'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import RollText from './RollText';
import { Star } from './doodles';
import useIsoLayoutEffect from '@/lib/useIsoLayoutEffect';
import { REDUCED_OK } from '@/lib/motion';
import { NAV_LINKS } from './nav';
import data from '@/data/portfolio.json';

const ELSEWHERE: [string, string][] = [
  ['ProductShare', data.projects[0].link],
  ['Duoph', 'https://www.duoph.in/'],
  ['Beegains Academy', data.projects[1].link],
  ['Zenith Drugstore', data.projects[2].link],
];

/** The footer rises from the bottom as a dark sheet, its corners tightening as it settles. */
export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      REDUCED_OK,
      () => {
        gsap.fromTo(
          el,
          { y: 160, scale: 0.92, borderTopLeftRadius: 90, borderTopRightRadius: 90 },
          {
            y: 0,
            scale: 1,
            borderTopLeftRadius: 36,
            borderTopRightRadius: 36,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: true },
          }
        );
        gsap.from(el.querySelectorAll('.footer-main > *, .footer-bottom'), {
          y: 50,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 60%' },
        });
      },
      el
    );
    return () => mm.revert();
  }, []);

  return (
    <footer ref={root} className="site-footer">
      <div className="footer-top">
        <a className="bracket has-roll" href="#home">
          <RollText>Back to top</RollText>
        </a>
      </div>

      <div className="footer-main">
        <div className="footer-intro">
          <a className="logo" href="#home" aria-label={`${data.about.name}, back to top`}>
            Praveen
            <Star />
          </a>
          <p>
            I&rsquo;m even better in conversation.
            <br />
            Say hi at <a href={`mailto:${data.about.email}`}>{data.about.email}</a>
          </p>
          <div className="footer-socials">
            {data.about.socials.map((s) => (
              <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="has-roll">
                <RollText>{s.platform}</RollText>
              </a>
            ))}
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          {NAV_LINKS.map(([name, id], i) => (
            <a key={id} href={`#${id}`} className="has-roll">
              <RollText>{name}</RollText>
              <small>0{i + 1}</small>
            </a>
          ))}
          {ELSEWHERE.map(([name, href], i) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="has-roll">
              <RollText>{name}</RollText>
              <small>0{NAV_LINKS.length + i + 1}</small>
            </a>
          ))}
        </nav>
      </div>

      <div className="footer-bottom label">
        <span>Handmade with ❤ in Kerala, India</span>
        <span>
          © {new Date().getFullYear()} {data.about.name} · Full stack developer in Kerala, India
        </span>
      </div>

      <div className="footer-giant" aria-hidden="true">
        <span className="display">Stay curious</span>
      </div>
    </footer>
  );
}
