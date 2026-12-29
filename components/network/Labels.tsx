'use client';

import { useEffect, useRef } from 'react';
import { GRAPH_NODES, VISITOR } from '@/lib/graph';
import { live } from '@/lib/engine';
import { screen } from '@/lib/screen';
import { network, useNetwork } from '@/lib/store';

/**
 * Node names drawn in HTML over the canvas: always facing the viewer, fading with distance, and
 * never caught by the bloom. The renderer calls `syncLabels()` every frame after updating `screen`.
 */

const elements: (HTMLSpanElement | null)[] = [];

/** Hub nodes are always labelled; skills only up close, in Explore mode, or when lit. */
const isHub = (i: number) => GRAPH_NODES[i].type !== 'skill';

export function syncLabels() {
  const s = network();
  const explore = s.mode === 'explore';
  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    if (!el) continue;
    const r = screen.r[i];
    const lit = live.node[i] > 0.95 || live.flash[i] > 0.5;
    let o = r > 0 ? Math.min(1, live.scale[i]) * screen.depth[i] : 0;
    if (!isHub(i)) o *= explore ? (lit ? 1 : 0.55) : lit ? 0.8 : 0;
    else if (!explore) o *= 0.85;
    if (s.selected && live.node[i] < 0.5) o *= 0.15;
    if (o < 0.02) {
      if (el.style.opacity !== '0') el.style.opacity = '0';
      continue;
    }
    el.style.opacity = o.toFixed(2);
    el.style.transform = `translate3d(${(screen.x[i] + r + 8).toFixed(1)}px, ${(screen.y[i] - 7).toFixed(1)}px, 0)`;
  }
}

export default function Labels() {
  const visitor = useNetwork((s) => s.visitor);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => () => void (elements.length = 0), []);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {GRAPH_NODES.map((n, i) => (
        <span
          key={n.id}
          ref={(el) => {
            elements[i] = el;
          }}
          style={{ opacity: 0 }}
          className={
            'absolute left-0 top-0 whitespace-nowrap font-mono uppercase will-change-transform ' +
            (isHub(i) ? 'text-[11px] tracking-[0.14em] text-ink' : 'text-[10px] tracking-[0.16em] text-ink-muted')
          }
        >
          {i === VISITOR ? (visitor ?? n.label) : n.label}
        </span>
      ))}
    </div>
  );
}
