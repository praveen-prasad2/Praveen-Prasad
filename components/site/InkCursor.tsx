'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

type Drop = { x: number; y: number; r: number; vx: number; vy: number; life: number; max: number; tick: boolean; a: number };

const MAX_DROPS = 260;

/** A small ink dot for a cursor that flicks red splatter as it moves. Fine pointers only. */
export default function InkCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const dot = dotRef.current;
    if (!canvas || !dot) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const html = document.documentElement;
    html.classList.add('has-cursor');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' });
    const drops: Drop[] = [];
    let last: { x: number; y: number } | null = null;
    let shown = false;

    const spawn = (x: number, y: number, speed: number) => {
      const n = Math.min(6, Math.floor(speed / 9));
      for (let i = 0; i < n && drops.length < MAX_DROPS; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * (10 + speed * 0.6);
        drops.push({
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist,
          r: Math.random() < 0.18 ? 2.2 + Math.random() * 2.2 : 0.8 + Math.random() * 1.4,
          vx: Math.cos(angle) * 0.25,
          vy: Math.sin(angle) * 0.25 + 0.05,
          life: 0,
          max: 40 + Math.random() * 40,
          tick: Math.random() < 0.35,
          a: angle,
        });
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!shown) {
        shown = true;
        gsap.set(dot, { x: e.clientX, y: e.clientY });
        html.classList.add('cursor-visible');
      }
      dotX(e.clientX);
      dotY(e.clientY);
      if (!reduce && last) spawn(e.clientX, e.clientY, Math.hypot(e.clientX - last.x, e.clientY - last.y));
      last = { x: e.clientX, y: e.clientY };
    };

    let dirty = false;
    const tick = () => {
      if (!drops.length && !dirty) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      dirty = drops.length > 0;
      if (!dirty) return;
      ctx.fillStyle = '#e33529';
      ctx.strokeStyle = '#e33529';
      ctx.lineCap = 'round';
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.life++;
        d.x += d.vx;
        d.y += d.vy;
        const t = d.life / d.max;
        if (t >= 1) {
          drops.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = 1 - t * t;
        if (d.tick) {
          // A short flick of ink, like a pen that skipped.
          ctx.lineWidth = d.r * 0.9;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x + Math.cos(d.a) * d.r * 3, d.y + Math.sin(d.a) * d.r * 3);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      dot.classList.toggle('is-hover', Boolean(target?.closest('a, button, summary, [role="button"]')));
    };
    const onLeave = () => {
      shown = false;
      last = null;
      html.classList.remove('cursor-visible');
    };
    const onDown = () => dot.classList.add('is-down');
    const onUp = () => dot.classList.remove('is-down');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', size);
    document.addEventListener('mouseover', onOver);
    html.addEventListener('mouseleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    gsap.ticker.add(tick);

    return () => {
      html.classList.remove('has-cursor', 'cursor-visible');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', size);
      document.removeEventListener('mouseover', onOver);
      html.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="ink-canvas" aria-hidden="true" />
      <div ref={dotRef} className="ink-dot" aria-hidden="true" />
    </>
  );
}
