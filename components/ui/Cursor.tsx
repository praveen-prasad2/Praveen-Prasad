'use client';

import { useEffect, useRef } from 'react';

/**
 * A small ring that follows the pointer and becomes a filled dot over nodes and links.
 * Mouse and trackpad only; touch devices and reduced motion keep the normal cursor.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ring.current!;
    const root = document.documentElement;
    root.classList.add('has-cursor');
    let x = -100;
    let y = -100;
    let cx = x;
    let cy = y;
    let raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const interactive = (e.target as Element | null)?.closest('a, button, [role="button"], input, textarea, select, label');
      el.dataset.state = root.dataset.cursor === 'node' || interactive ? 'dot' : '';
      el.style.opacity = '1';
    };
    const hide = () => (el.style.opacity = '0');
    const tick = () => {
      cx += (x - cx) * 0.3;
      cy += (y - cy) * 0.3;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', hide);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', hide);
    };
  }, []);

  return (
    <div ref={ring} aria-hidden="true" data-print-hide className="group pointer-events-none fixed left-0 top-0 z-[200] opacity-0 transition-opacity" data-state="">
      <span className="absolute -left-3.5 -top-3.5 block h-7 w-7 rounded-full border border-ink/70 transition-all duration-200 group-data-[state=dot]:left-[-5px] group-data-[state=dot]:top-[-5px] group-data-[state=dot]:h-2.5 group-data-[state=dot]:w-2.5 group-data-[state=dot]:border-ai group-data-[state=dot]:bg-ai group-data-[state=dot]:shadow-[0_0_14px_#FB923C]" />
    </div>
  );
}
