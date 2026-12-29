'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { COPY, GROW_STEPS } from '@/data/network';
import { useNetwork } from '@/lib/store';
import { cn } from '@/lib/cn';

/**
 * "How the network grew": Grow mode replays the network year by year (2023 → Next), and the scrubber
 * lets you jump to any year. "Next" adds the RAG node being learned and a ghost: AI Engineer, in training.
 */
export default function TimelineScrubber() {
  const grow = useNetwork((s) => s.grow);
  const set = useNetwork((s) => s.set);
  const reducedMotion = useNetwork((s) => s.reducedMotion);
  const index = grow === null ? -1 : GROW_STEPS.findIndex((g) => g.step === grow);
  const playing = useNetwork((s) => s.grow !== null) && index < GROW_STEPS.length - 1;

  // Auto-play: step through the years, then stop on "Next".
  useEffect(() => {
    if (grow === null || reducedMotion || index >= GROW_STEPS.length - 1) return;
    const t = setTimeout(() => set({ grow: GROW_STEPS[index + 1].step }), 2200);
    return () => clearTimeout(t);
  }, [grow, index, reducedMotion, set]);

  const toggle = () => set({ grow: grow === null ? GROW_STEPS[0].step : null, selected: null });
  const current = index >= 0 ? GROW_STEPS[index] : null;

  return (
    <div className="panel flex w-full max-w-xl flex-col gap-3 p-3 sm:p-4">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={toggle} aria-pressed={grow !== null} className="flex items-center gap-2 rounded-panel border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink-muted">
          {grow === null ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
          {grow === null ? COPY.explore.grow : COPY.explore.growOff}
        </button>
        <AnimatePresence mode="wait">
          {current && (
            <motion.p key={current.label} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="truncate text-right text-[13px] text-ink-muted" aria-live="polite">
              {current.caption}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <div role="group" aria-label={COPY.explore.scrubberLabel} className="relative grid grid-cols-5">
        <span aria-hidden="true" className="absolute inset-x-[10%] top-[7px] h-px bg-line-strong" />
        <span aria-hidden="true" className="absolute left-[10%] top-[7px] h-px bg-ai transition-[width] duration-700" style={{ width: index > 0 ? `${(index / (GROW_STEPS.length - 1)) * 80}%` : 0 }} />
        {GROW_STEPS.map((g, i) => (
          <button key={g.label} type="button" aria-pressed={grow === g.step} onClick={() => set({ grow: g.step, selected: null })} className="group relative flex flex-col items-center gap-2">
            <span className={cn('h-[15px] w-[15px] rounded-full border-2 transition-colors', i <= index ? 'border-ai bg-ai' : 'border-line-strong bg-void group-hover:border-ink-muted', g.step === 'next' && 'border-dashed')} />
            <span className={cn('font-mono text-[11px] uppercase tracking-[0.12em]', i === index ? 'text-ink' : 'text-ink-faint')}>{g.label}</span>
          </button>
        ))}
      </div>
      {playing && <span className="sr-only">{current?.caption}</span>}
    </div>
  );
}
