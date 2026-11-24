'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import data from '@/data/portfolio.json';
import { Star } from './doodles';
import { NAV_LINKS } from './nav';

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const openRef = useRef(false);
  const [open, setOpen] = useState(false);

  // Hide on scroll down, come back on scroll up.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        header.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 160 && !openRef.current);
      },
    });
    return () => trigger.kill();
  }, []);

  // Escape closes; scrolling is locked while the menu is open.
  useEffect(() => {
    openRef.current = open;
    document.documentElement.classList.toggle('menu-locked', open);
    if (open) headerRef.current?.classList.remove('is-hidden');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header ref={headerRef} className={open ? 'site-header menu-open' : 'site-header'}>
        <a className="logo" href="#home" aria-label={`${data.about.name}, back to top`} onClick={() => setOpen(false)}>
          Praveen
          <Star />
        </a>
        <button
          className="burger"
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
          <i />
        </button>
      </header>

      <div id="site-menu" className={open ? 'takeover is-open' : 'takeover'} aria-hidden={!open}>
        <nav className="takeover-links" aria-label="Main navigation">
          {NAV_LINKS.map(([name, id], i) => (
            <a
              key={id}
              className="display"
              href={`#${id}`}
              style={{ '--i': i } as CSSProperties}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              <span>
                {name}
                <small>0{i + 1}</small>
              </span>
            </a>
          ))}
        </nav>
        <div className="takeover-foot">
          <a href={`mailto:${data.about.email}`} tabIndex={open ? 0 : -1}>
            {data.about.email}
          </a>
          <div>
            {data.about.socials.map((s) => (
              <a key={s.id} href={s.url} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
                {s.platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
