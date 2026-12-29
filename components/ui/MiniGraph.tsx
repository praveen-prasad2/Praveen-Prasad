'use client';

import { CLUSTERS } from '@/data/network';
import { neighbourIds, nodeById } from '@/lib/graph';
import { useNetwork } from '@/lib/store';

/** "Connected to": the open node in the middle and its neighbours around it. Click one to fly there. */
export default function MiniGraph({ id }: { id: string }) {
  const select = useNetwork((s) => s.select);
  const node = nodeById(id);
  const others = neighbourIds(id)
    .filter((n) => n !== 'visitor')
    .map(nodeById);
  const R = 74;
  const size = 220;
  const c = size / 2;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="h-auto w-full max-w-[260px]" role="group">
      {others.map((o, k) => {
        const a = (k / others.length) * Math.PI * 2 - Math.PI / 2;
        const x = c + Math.cos(a) * R;
        const y = c + Math.sin(a) * R;
        return (
          <g key={o.id}>
            <line x1={c} y1={c} x2={x} y2={y} stroke={CLUSTERS[o.cluster].color} strokeOpacity={0.4} />
            <a
              href={`#${o.id}`}
              role="button"
              aria-label={o.label}
              onClick={(e) => {
                e.preventDefault();
                select(o.id);
              }}
            >
              <circle cx={x} cy={y} r={14} fill="transparent" />
              <circle cx={x} cy={y} r={o.type === 'project' ? 6 : 4.5} fill={CLUSTERS[o.cluster].color} />
              <text x={x} y={y + (y > c ? 19 : -11)} textAnchor="middle" className="fill-ink-muted font-mono text-[8px] uppercase">
                {o.label.length > 16 ? `${o.label.slice(0, 15)}…` : o.label}
              </text>
            </a>
          </g>
        );
      })}
      <circle cx={c} cy={c} r={9} fill={CLUSTERS[node.cluster].color} />
      <circle cx={c} cy={c} r={15} fill="none" stroke={CLUSTERS[node.cluster].color} strokeOpacity={0.5} />
    </svg>
  );
}
