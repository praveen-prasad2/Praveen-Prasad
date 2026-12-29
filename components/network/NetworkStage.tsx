'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { GRAPH_NODES } from '@/lib/graph';
import { cursorFire, live, startEngine, touch } from '@/lib/engine';
import { detectRenderer, prefersReducedMotion } from '@/lib/device';
import { nearest } from '@/lib/screen';
import { setSound } from '@/lib/sound';
import { network, useNetwork, type View } from '@/lib/store';
import { cn } from '@/lib/cn';
import Labels from './Labels';
import Tooltip from './Tooltip';
import { scene3d } from './shared';

// The 3D scene (three.js, R3F, postprocessing) and the 2D canvas load only when needed.
const NetworkScene = dynamic(() => import('./NetworkScene'), { ssr: false });
const Network2D = dynamic(() => import('./Network2D'), { ssr: false });

/**
 * The live network layer. Picks a renderer for this device, loads it lazily, and turns pointer
 * movement into hover, cursor glow and clicks. In the hero it sits behind the text; in Explore mode
 * it fills the screen. Not rendered at all in Classic view.
 */
export default function NetworkStage() {
  const view = useNetwork((s) => s.view);
  const renderer = useNetwork((s) => s.renderer);
  const mode = useNetwork((s) => s.mode);
  const ready = useNetwork((s) => s.ready);
  const set = useNetwork((s) => s.set);
  const stage = useRef<HTMLDivElement>(null);

  // Decide once: which view, which renderer, and whether motion is reduced.
  useEffect(() => {
    const root = document.documentElement;
    set({
      view: (root.dataset.view as View) ?? 'network',
      renderer: detectRenderer(),
      reducedMotion: prefersReducedMotion(),
    });
    startEngine();
    const sound = useNetwork.subscribe((s, p) => s.sound !== p.sound && setSound(s.sound));
    return sound;
  }, [set]);

  // Pause the canvas while page content covers it (only the hero and contact sections show it).
  useEffect(() => {
    if (view !== 'network') return;
    const targets = ['top', 'contact'].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const showing = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? showing.add(e.target) : showing.delete(e.target);
      set({ stageVisible: showing.size > 0 });
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [view, set]);

  // Pointer: hover a node, make the nearest node glow and fire, click to open.
  useEffect(() => {
    const el = stage.current;
    if (!el || view !== 'network') return;
    let down = { x: 0, y: 0 };
    let lastCursor = -1;

    const local = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
    };
    const onMove = (e: PointerEvent) => {
      touch();
      const p = local(e);
      scene3d.pointer.x = (p.x / p.w) * 2 - 1;
      scene3d.pointer.y = -((p.y / p.h) * 2 - 1);
      if (e.pointerType === 'touch') return;
      const hit = nearest(p.x, p.y, 10);
      const id = hit >= 0 ? GRAPH_NODES[hit].id : null;
      if (id !== network().hovered) set({ hovered: id });
      document.documentElement.dataset.cursor = id ? 'node' : '';
      // The node nearest the cursor glows and sends signals to its neighbours.
      const glow = nearest(p.x, p.y, 140);
      live.cursorNode = glow;
      if (glow !== lastCursor && glow >= 0) cursorFire(glow);
      lastCursor = glow;
    };
    const onDown = (e: PointerEvent) => {
      down = { x: e.clientX, y: e.clientY };
    };
    const onUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) return;
      const p = local(e);
      const hit = nearest(p.x, p.y, e.pointerType === 'touch' ? 22 : 10);
      if (hit >= 0 && GRAPH_NODES[hit].id !== 'visitor') network().select(GRAPH_NODES[hit].id);
      else if (network().selected) network().select(null);
    };
    const onLeave = () => {
      set({ hovered: null });
      live.cursorNode = -1;
      lastCursor = -1;
      document.documentElement.dataset.cursor = '';
    };
    // Listen on the window: in the hero, the text layer above the stage lets the pointer through.
    const onWindowMove = (e: PointerEvent) => (isOverStage(e) ? onMove(e) : lastCursor >= 0 && onLeave());
    const isOverStage = (e: PointerEvent) => {
      const target = e.target as Element | null;
      return !!target && (el.contains(target) || !!target.closest('[data-stage-through]'));
    };
    const onWindowDown = (e: PointerEvent) => isOverStage(e) && onDown(e);
    const onWindowUp = (e: PointerEvent) => isOverStage(e) && onUp(e);
    window.addEventListener('pointermove', onWindowMove, { passive: true });
    window.addEventListener('pointerdown', onWindowDown);
    window.addEventListener('pointerup', onWindowUp);
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onWindowMove);
      window.removeEventListener('pointerdown', onWindowDown);
      window.removeEventListener('pointerup', onWindowUp);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [view, set]);

  if (view !== 'network') return null;
  return (
    <div
      ref={stage}
      className={cn('fixed inset-0 transition-opacity duration-700', mode === 'explore' ? 'z-30' : 'z-0', ready ? 'opacity-100' : 'opacity-0')}
    >
      {renderer === '2d' ? <Network2D /> : renderer ? <NetworkScene lite={renderer === '3d-lite'} /> : null}
      <Labels />
      <Tooltip />
    </div>
  );
}
