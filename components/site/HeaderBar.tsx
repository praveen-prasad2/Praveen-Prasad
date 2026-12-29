'use client';

import { useEffect, useRef } from 'react';

/** The sticky bar. Once the page scrolls it slides up a little, and its parts shrink to fit (group-data-[compact]). Its layout height never changes. */
export default function HeaderBar({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => ref.current?.toggleAttribute('data-compact', scrollY > 40);
    update();
    addEventListener('scroll', update, { passive: true });
    return () => removeEventListener('scroll', update);
  }, []);
  return (
    <header ref={ref} className="group/bar sticky top-0 z-50 border-b border-line bg-canvas transition-transform duration-200 ease-out data-[compact]:-translate-y-[14px]">
      {children}
    </header>
  );
}
