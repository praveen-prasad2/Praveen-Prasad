'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CLUSTERS, TYPE_LABELS } from '@/data/network';
import { indexOf, nodeById } from '@/lib/graph';
import { screen } from '@/lib/screen';
import { useNetwork } from '@/lib/store';

/** Hovering a node: its name, type and one line, following the node as the network turns. */
export default function Tooltip() {
  const hovered = useNetwork((s) => (s.selected ? null : s.hovered));
  const box = useRef<HTMLDivElement>(null);
  const node = hovered ? nodeById(hovered) : null;

  useEffect(() => {
    if (!hovered) return;
    const i = indexOf.get(hovered) ?? -1;
    let raf = 0;
    const follow = () => {
      const el = box.current;
      if (el && i >= 0) {
        const x = Math.min(screen.x[i] + screen.r[i] + 16, window.innerWidth - el.offsetWidth - 16);
        el.style.transform = `translate3d(${x}px, ${screen.y[i] + 14}px, 0)`;
      }
      raf = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(raf);
  }, [hovered]);

  return (
    <div ref={box} className="pointer-events-none absolute left-0 top-0 z-10" aria-hidden="true">
      <AnimatePresence>
        {node && (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: 0.18 }}
            className="panel w-64 p-3"
          >
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: CLUSTERS[node.cluster].color }} />
              {TYPE_LABELS[node.type]}
              {node.year && <span>· {node.year}</span>}
            </p>
            <p className="mt-1.5 font-display text-lg leading-tight text-ink">{node.label}</p>
            <p className="mt-1 text-[13px] leading-snug text-ink-muted">{node.description}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
