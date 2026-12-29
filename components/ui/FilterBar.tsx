'use client';

import { motion } from 'motion/react';
import { CLUSTERS, COPY, FILTERS, type FilterId } from '@/data/network';
import { useNetwork } from '@/lib/store';
import { cn } from '@/lib/cn';

const DOT: Partial<Record<FilterId, string>> = {
  frontend: CLUSTERS.frontend.color,
  backend: CLUSTERS.backend.color,
  ai: CLUSTERS.ai.color,
  projects: CLUSTERS.projects.color,
  experience: CLUSTERS.experience.color,
  ventures: CLUSTERS.founder.color,
};

/** Filter chips: brighten one cluster, dim the rest, and the camera re-frames it. */
export default function FilterBar() {
  const filter = useNetwork((s) => s.filter);
  const setFilter = useNetwork((s) => s.setFilter);
  return (
    <div role="group" aria-label={COPY.explore.filtersLabel} className="flex max-w-full gap-1.5 overflow-x-auto rounded-panel border border-line bg-fog/90 p-1">
      {FILTERS.map((f) => (
        <button
          key={f.id}
          type="button"
          aria-pressed={filter === f.id}
          onClick={() => setFilter(f.id)}
          className={cn('relative flex shrink-0 items-center gap-2 rounded-[6px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors', filter === f.id ? 'text-void' : 'text-ink-muted hover:text-ink')}
        >
          {filter === f.id && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-[6px] bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
          {DOT[f.id] && <span className="relative h-1.5 w-1.5 rounded-full" style={{ background: DOT[f.id] }} />}
          <span className="relative">{f.label}</span>
        </button>
      ))}
    </div>
  );
}
