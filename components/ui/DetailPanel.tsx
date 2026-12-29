'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { CLUSTERS, COPY, TYPE_LABELS, type NetworkNode } from '@/data/network';
import { nodeById, skillsOf, usedIn } from '@/lib/graph';
import { useNetwork } from '@/lib/store';
import MiniGraph from './MiniGraph';
import ProjectShot from './ProjectShot';

const C = COPY.panel;

function Heading({ children }: { children: React.ReactNode }) {
  return <h3 className="label mb-3 mt-8">{children}</h3>;
}

/** Skill chips: clicking one flies the camera to that skill's node. */
function NodeChips({ nodes, extra = [] }: { nodes: NetworkNode[]; extra?: string[] }) {
  const select = useNetwork((s) => s.select);
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={COPY.labels.stack}>
      {nodes.map((n) => (
        <li key={n.id}>
          <button type="button" onClick={() => select(n.id)} className="chip transition-colors hover:border-ink-muted hover:text-ink">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: CLUSTERS[n.cluster].color }} />
            {n.label}
          </button>
        </li>
      ))}
      {extra.map((s) => (
        <li key={s} className="chip">
          {s}
        </li>
      ))}
    </ul>
  );
}

function Body({ node }: { node: NetworkNode }) {
  const skills = skillsOf(node.id);
  const used = usedIn(node.id);
  const isProject = node.type === 'project';
  const isSkill = node.type === 'skill' || node.type === 'learning';
  return (
    <>
      {node.problem && (
        <>
          <Heading>{C.problem}</Heading>
          <p className="leading-relaxed text-ink">{node.problem}</p>
        </>
      )}
      {!isProject && <p className="mt-6 leading-relaxed text-ink">{node.description}</p>}
      {node.details?.length ? (
        <>
          <Heading>{isProject ? C.built : C.details}</Heading>
          <ul className="space-y-2.5">
            {node.details.map((d) => (
              <li key={d} className="flex gap-3 text-[15px] leading-snug text-ink-muted">
                <span aria-hidden="true" className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: CLUSTERS[node.cluster].color }} />
                {d}
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {(skills.length > 0 || node.extraStack?.length) && !isSkill && (
        <>
          <Heading>{C.stack}</Heading>
          <NodeChips nodes={skills} extra={node.extraStack} />
        </>
      )}
      {isSkill && used.length > 0 && (
        <>
          <Heading>{C.usedIn}</Heading>
          <NodeChips nodes={used} />
        </>
      )}
      {node.image && <ProjectShot node={node} className="mt-8" />}
      {(node.links?.live || node.links?.github || isProject) && (
        <div className="mt-8 flex flex-wrap gap-2">
          {node.links?.live && (
            <a href={node.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-1.5 rounded-panel bg-ink px-4 text-sm font-medium text-void hover:bg-white">
              {C.live} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {node.links?.github && (
            <a href={node.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-1.5 rounded-panel border border-line-strong px-4 text-sm hover:border-ink">
              {C.code} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {isProject && (
            <Link href={`/projects/${node.id}`} className="inline-flex h-10 items-center gap-1.5 rounded-panel border border-line-strong px-4 text-sm hover:border-ink">
              {C.caseStudy} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
      {node.quote && (
        <blockquote className="mt-8 border-l-2 border-ai pl-4">
          <p className="text-[15px] italic leading-relaxed text-ink">“{node.quote.text}”</p>
          <footer className="mt-2 text-sm text-ink-muted">
            {node.quote.name}, {node.quote.role}
          </footer>
        </blockquote>
      )}
      <Heading>{C.connected}</Heading>
      <MiniGraph id={node.id} />
    </>
  );
}

/** The detail panel: slides in from the right when a node is opened. Esc or × closes it. */
export default function DetailPanel() {
  const selected = useNetwork((s) => s.selected);
  const select = useNetwork((s) => s.select);
  const node = selected ? nodeById(selected) : null;
  const scroller = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lenis smooth scrolling inside the panel (mouse and trackpad only).
  useEffect(() => {
    if (!node || !scroller.current || !content.current) return;
    scroller.current.scrollTop = 0;
    closeRef.current?.focus({ preventScroll: true });
    if (matchMedia('(pointer: coarse)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let lenis: { destroy: () => void } | null = null;
    let alive = true;
    import('lenis').then(({ default: Lenis }) => {
      if (alive && scroller.current && content.current) lenis = new Lenis({ wrapper: scroller.current, content: content.current, autoRaf: true, duration: 0.9 });
    });
    return () => {
      alive = false;
      lenis?.destroy();
    };
  }, [node]);

  return (
    <AnimatePresence>
      {node && (
        <motion.aside
          key="panel"
          aria-labelledby="panel-title"
          initial={{ x: '104%' }}
          animate={{ x: 0 }}
          exit={{ x: '104%' }}
          transition={{ type: 'spring', stiffness: 260, damping: 32 }}
          className="panel fixed bottom-3 right-3 top-[72px] z-40 flex w-[min(440px,calc(100vw-24px))] flex-col overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <p className="label flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: CLUSTERS[node.cluster].color }} />
              {node.status === 'learning' ? C.learning : node.status === 'coming-soon' ? C.comingSoon : TYPE_LABELS[node.type]}
              {node.year && <span className="text-ink-faint">· {node.year}</span>}
            </p>
            <button ref={closeRef} type="button" onClick={() => select(null)} aria-label={`${C.close} (Esc)`} className="grid h-8 w-8 place-items-center rounded-panel border border-line text-ink-muted hover:text-ink">
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <div ref={scroller} className="flex-1 overflow-y-auto overscroll-contain">
            <motion.div ref={content} key={node.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.1 }} className="px-5 pb-10 pt-6">
              <h2 id="panel-title" className="text-4xl leading-[1.02] md:text-[2.75rem]">
                {node.label}
              </h2>
              {(node.category || node.role) && (
                <p className="mt-3 text-ink-muted">
                  {[node.role, node.org ?? node.category, node.place].filter(Boolean).join(' · ')}
                </p>
              )}
              <Body node={node} />
            </motion.div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
