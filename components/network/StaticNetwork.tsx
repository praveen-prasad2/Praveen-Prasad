import { COPY } from '@/data/network';
import { EDGES, GRAPH_NODES, VISITOR, colorOf, sizeOf } from '@/lib/graph';
import { project2D } from '@/lib/layout';

/**
 * The network as a static SVG, rendered on the server: it shows instantly while the 3D scene loads,
 * and it is the network in Classic view and for reduced motion. Same layout as the live versions.
 */
export default function StaticNetwork({ className, labels = false }: { className?: string; labels?: boolean }) {
  const pts = project2D();
  const hidden = (i: number) => i === VISITOR || GRAPH_NODES[i].status === 'in-training';
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const pad = 2.5;
  const minX = Math.min(...xs) - pad;
  const minY = Math.min(...ys) - pad;
  const vb = `${minX.toFixed(1)} ${minY.toFixed(1)} ${(Math.max(...xs) - minX + pad).toFixed(1)} ${(Math.max(...ys) - minY + pad).toFixed(1)}`;

  return (
    <svg viewBox={vb} role="img" aria-label={COPY.hero.staticLabel} className={className}>
      <g strokeWidth={0.05}>
        {EDGES.map(([a, b], e) =>
          hidden(a) || hidden(b) ? null : (
            <line key={e} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} stroke={colorOf(GRAPH_NODES[a])} strokeOpacity={0.22} />
          )
        )}
      </g>
      {GRAPH_NODES.map((n, i) => {
        if (hidden(i)) return null;
        const r = 0.2 * sizeOf(n) * pts[i].scale;
        const c = colorOf(n);
        const o = Math.min(1, 0.45 + (pts[i].scale - 0.7) * 1.3) * (n.status ? 0.6 : 1);
        return (
          <g key={n.id} opacity={o}>
            <circle cx={pts[i].x} cy={pts[i].y} r={r * 3.2} fill={c} opacity={0.08} />
            <circle cx={pts[i].x} cy={pts[i].y} r={r} fill={c} />
            <circle cx={pts[i].x} cy={pts[i].y} r={r * 1.6} fill="none" stroke={c} strokeWidth={0.04} strokeDasharray={n.status ? '0.15 0.12' : undefined} />
            {labels && n.type !== 'skill' && (
              <text x={pts[i].x + r * 1.6 + 0.25} y={pts[i].y + 0.12} fontSize={0.42} fill="#A8A29E" className="font-mono uppercase" letterSpacing={0.05}>
                {n.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
