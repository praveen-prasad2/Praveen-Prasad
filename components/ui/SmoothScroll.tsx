'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';
import { useNetwork } from '@/lib/store';

/**
 * Lenis smooth scrolling for the page, on mouse and trackpad only (touch keeps native scrolling) and
 * never with reduced motion. It stops while Explore mode is open, since the network is full screen.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let lenis: Lenis | null = null;
    let alive = true;
    import('lenis').then(({ default: LenisClass }) => {
      if (!alive) return;
      lenis = new LenisClass({ autoRaf: true, duration: 1.1, anchors: { offset: -72 } });
      if (useNetwork.getState().mode === 'explore') lenis.stop();
    });
    const unsubscribe = useNetwork.subscribe((s, prev) => {
      if (s.mode !== prev.mode) s.mode === 'explore' ? lenis?.stop() : lenis?.start();
    });
    return () => {
      alive = false;
      unsubscribe();
      lenis?.destroy();
    };
  }, []);
  return null;
}
