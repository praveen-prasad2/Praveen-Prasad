'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { COPY, TYPE_LABELS } from '@/data/network';
import { GRAPH_NODES, indexOf, neighbours, nodeById } from '@/lib/graph';
import { touch } from '@/lib/engine';
import { inDirection, screen } from '@/lib/screen';
import { network, useNetwork } from '@/lib/store';
import DetailPanel from './DetailPanel';
import FilterBar from './FilterBar';
import TimelineScrubber from './TimelineScrubber';

const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
const typing = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

/**
 * Explore mode: the network full screen with the filter bar, Grow mode scrubber and detail panel.
 * Keyboard: arrow keys move between connected nodes, Enter opens one, Esc closes the panel and then
 * leaves Explore mode.
 */
export default function ExploreUI() {
  const mode = useNetwork((s) => s.mode);
  const view = useNetwork((s) => s.view);
  const focused = useNetwork((s) => s.focused);
  const set = useNetwork((s) => s.set);
  const stage = useRef<HTMLDivElement>(null);
  const open = mode === 'explore' && view === 'network';

  const exit = () => set({ mode: 'hero', selected: null, focused: null, filter: 'all', grow: null, hovered: null });

  // Lock the page while exploring, and put keyboard focus on the network.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    stage.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (typing(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
      touch();
      const s = network();
      if (e.key === 'Escape') {
        if (s.chatOpen) return;
        e.preventDefault();
        if (s.selected) s.select(null);
        else exit();
        return;
      }
      if (e.key === 'Enter' && s.focused && !(e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement)) {
        e.preventDefault();
        s.select(s.focused);
        return;
      }
      const dir = ARROWS[e.key];
      if (!dir) return;
      e.preventDefault();
      const from = indexOf.get(s.focused ?? s.selected ?? 'praveen') ?? 0;
      let to = inDirection(from, neighbours(from), dir[0], dir[1]);
      if (to < 0) to = inDirection(from, GRAPH_NODES.map((_, i) => i).filter((i) => i !== from && GRAPH_NODES[i].id !== 'visitor'), dir[0], dir[1]);
      if (to >= 0) set({ focused: GRAPH_NODES[to].id, hovered: null });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, set]);

  const focusNode = focused ? nodeById(focused) : null;
  const ring = focused ? indexOf.get(focused) : undefined;

  return (
    <AnimatePresence>
      {open && (
        <motion.div key="explore" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="pointer-events-none fixed inset-0 z-40">
          {/* Keyboard target and screen-reader description of the network. */}
          <div ref={stage} tabIndex={-1} role="application" aria-label={COPY.explore.stage} aria-describedby="explore-focus" className="absolute inset-0 outline-none" />
          <p id="explore-focus" className="sr-only" aria-live="polite">
            {focusNode ? `${COPY.explore.focused}: ${focusNode.label}, ${TYPE_LABELS[focusNode.type]}. ${focusNode.description}` : ''}
          </p>
          {ring !== undefined && <FocusRing index={ring} />}

          <div className="pointer-events-auto absolute inset-x-0 top-[72px] flex flex-wrap items-center gap-2 px-3 sm:px-5">
            <button type="button" onClick={exit} className="flex h-10 items-center gap-2 rounded-panel border border-line bg-fog/90 px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:border-ink-muted">
              <ArrowLeft size={14} aria-hidden="true" /> {COPY.explore.exit}
            </button>
            <FilterBar />
          </div>

          <div className="pointer-events-auto absolute bottom-4 left-3 right-3 flex items-end justify-center sm:left-5 lg:right-[470px]">
            <TimelineScrubber />
          </div>
          <p className="label absolute bottom-6 left-5 hidden !text-[10px] !text-ink-faint 2xl:block">{COPY.explore.keys}</p>

          <div className="pointer-events-auto">
            <DetailPanel />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** A dashed ring around the node under keyboard focus, following it on screen. */
function FocusRing({ index }: { index: number }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const follow = () => {
      const r = Math.max(screen.r[index] * 2.2, 14);
      if (el.current) {
        el.current.style.transform = `translate3d(${screen.x[index] - r}px, ${screen.y[index] - r}px, 0)`;
        el.current.style.width = el.current.style.height = `${r * 2}px`;
      }
      raf = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(raf);
  }, [index]);
  return <span ref={el} aria-hidden="true" className="absolute left-0 top-0 rounded-full border-2 border-dashed border-ai" />;
}
