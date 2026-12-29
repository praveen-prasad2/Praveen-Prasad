import { ImageResponse } from 'next/og';
import { CLUSTERS, PERSON, SITE } from '@/data/network';
import { EDGES, GRAPH_NODES, VISITOR, colorOf, sizeOf } from '@/lib/graph';
import { project2D } from '@/lib/layout';

export const runtime = 'edge';
export const alt = `${PERSON.name}, ${PERSON.role} in Kerala: a network of his skills, projects and experience`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The share image: a dark render of the network (same layout as the site) with Praveen's name in large type. */
export default function OgImage() {
  const pts = project2D(0.5, 0.2);
  const hidden = (i: number) => i === VISITOR || GRAPH_NODES[i].status === 'in-training';
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const minX = Math.min(...xs) - 1.5;
  const minY = Math.min(...ys) - 1.5;
  const w = Math.max(...xs) - minX + 1.5;
  const h = Math.max(...ys) - minY + 1.5;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#05080A', color: '#E7E5E4', position: 'relative', fontFamily: 'sans-serif' }}>
        <svg width="760" height="630" viewBox={`${minX} ${minY} ${w} ${h}`} style={{ position: 'absolute', right: -60, top: 0 }}>
          {EDGES.map(([a, b], e) =>
            hidden(a) || hidden(b) ? null : <line key={e} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} stroke={colorOf(GRAPH_NODES[a])} strokeOpacity={0.28} strokeWidth={0.06} />
          )}
          {GRAPH_NODES.map((n, i) => {
            if (hidden(i)) return null;
            const r = 0.22 * sizeOf(n) * pts[i].scale;
            return (
              <g key={n.id}>
                <circle cx={pts[i].x} cy={pts[i].y} r={r * 3.4} fill={colorOf(n)} fillOpacity={0.12} />
                <circle cx={pts[i].x} cy={pts[i].y} r={r} fill={colorOf(n)} />
                <circle cx={pts[i].x} cy={pts[i].y} r={r * 1.6} fill="none" stroke={colorOf(n)} strokeOpacity={0.6} strokeWidth={0.05} />
              </g>
            );
          })}
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', width: '100%' }}>
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: 4, color: '#A8A29E' }}>FULL STACK DEVELOPER · KERALA, INDIA</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', flexDirection: 'column', fontSize: 120, fontWeight: 700, letterSpacing: -5, lineHeight: 0.92 }}>
              <span>Praveen</span>
              <span>Prasad</span>
            </div>
            <div style={{ display: 'flex', fontSize: 32, marginTop: 24, color: '#A8A29E' }}>React · Next.js · Node.js · AI</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28, fontSize: 22, color: '#A8A29E' }}>
            {(['frontend', 'backend', 'ai', 'founder'] as const).map((c) => (
              <div key={c} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 14, height: 14, borderRadius: 7, background: CLUSTERS[c].color }} />
                {CLUSTERS[c].label}
              </div>
            ))}
            <div style={{ display: 'flex', marginLeft: 'auto', color: '#E7E5E4' }}>{SITE.domain}</div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
