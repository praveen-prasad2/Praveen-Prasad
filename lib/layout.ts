import type { ClusterId } from '@/data/network';
import { EDGES, GRAPH_NODES, VISITOR, sizeOf } from './graph';

/**
 * A small, deterministic 3D force layout (no dependency, same result on server and client):
 * nodes repel each other, connections act as springs, and each cluster is pulled toward its own
 * region so the network reads as five areas of skill around Praveen at the centre.
 * The result is cached and scaled to fit a sphere of radius RADIUS.
 */

export const RADIUS = 10;

/** Where each cluster settles, roughly. */
const ANCHORS: Record<ClusterId, [number, number, number]> = {
  core: [0, 0, 0],
  projects: [0, -0.5, 1.5],
  frontend: [-7, 3.5, -1],
  backend: [6.5, 3.5, -2],
  ai: [6, -4, 2],
  founder: [-5, -5, 2],
  experience: [-2, 6.5, 3],
};

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

let cache: Float32Array | null = null;

/** Positions as a flat [x, y, z, x, y, z, ...] array, one triple per node in GRAPH_NODES order. */
export function getLayout(): Float32Array {
  if (cache) return cache;
  const n = GRAPH_NODES.length;
  const rand = seeded(7);
  const p = new Float32Array(n * 3);
  const v = new Float32Array(n * 3);
  GRAPH_NODES.forEach((node, i) => {
    const a = ANCHORS[node.cluster];
    p[i * 3] = a[0] + (rand() - 0.5) * 4;
    p[i * 3 + 1] = a[1] + (rand() - 0.5) * 4;
    p[i * 3 + 2] = a[2] + (rand() - 0.5) * 4;
  });

  const steps = 320;
  for (let step = 0; step < steps; step++) {
    const cool = 1 - step / steps;
    // Repulsion between every pair (bigger nodes push harder).
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        let dx = p[i * 3] - p[j * 3];
        let dy = p[i * 3 + 1] - p[j * 3 + 1];
        let dz = p[i * 3 + 2] - p[j * 3 + 2];
        const d2 = Math.max(dx * dx + dy * dy + dz * dz, 0.01);
        const f = (2.2 * (sizeOf(GRAPH_NODES[i]) + sizeOf(GRAPH_NODES[j]))) / d2;
        const d = Math.sqrt(d2);
        dx /= d;
        dy /= d;
        dz /= d;
        v[i * 3] += dx * f;
        v[i * 3 + 1] += dy * f;
        v[i * 3 + 2] += dz * f;
        v[j * 3] -= dx * f;
        v[j * 3 + 1] -= dy * f;
        v[j * 3 + 2] -= dz * f;
      }
    }
    // Springs along connections.
    for (const [a, b] of EDGES) {
      const dx = p[b * 3] - p[a * 3];
      const dy = p[b * 3 + 1] - p[a * 3 + 1];
      const dz = p[b * 3 + 2] - p[a * 3 + 2];
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
      const f = (d - 3.2) * 0.04;
      v[a * 3] += (dx / d) * f;
      v[a * 3 + 1] += (dy / d) * f;
      v[a * 3 + 2] += (dz / d) * f;
      v[b * 3] -= (dx / d) * f;
      v[b * 3 + 1] -= (dy / d) * f;
      v[b * 3 + 2] -= (dz / d) * f;
    }
    // Pull toward the cluster's region; the core stays at the centre.
    GRAPH_NODES.forEach((node, i) => {
      const a = ANCHORS[node.cluster];
      const k = node.type === 'core' ? 0.5 : 0.03;
      for (let c = 0; c < 3; c++) {
        v[i * 3 + c] += (a[c] - p[i * 3 + c]) * k;
        p[i * 3 + c] += v[i * 3 + c] * 0.5 * cool;
        v[i * 3 + c] *= 0.6;
      }
    });
  }

  // Fit inside the sphere.
  let max = 0;
  for (let i = 0; i < n; i++) max = Math.max(max, Math.hypot(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]));
  const scale = RADIUS / (max || 1);
  for (let i = 0; i < p.length; i++) p[i] *= scale;

  // The visitor appears at the outer edge, out to the right of the network.
  p[VISITOR * 3] = RADIUS * 1.15;
  p[VISITOR * 3 + 1] = -RADIUS * 0.15;
  p[VISITOR * 3 + 2] = RADIUS * 0.35;

  cache = p;
  return p;
}

/** A simple perspective projection of the layout to 2D (for the static SVG, the 2D canvas and the share image). */
export function project2D(angle = 0.35, tilt = 0.18, distance = 30) {
  const p = getLayout();
  const out: { x: number; y: number; z: number; scale: number }[] = [];
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  for (let i = 0; i < p.length / 3; i++) {
    const x0 = p[i * 3];
    const y0 = p[i * 3 + 1];
    const z0 = p[i * 3 + 2];
    const x1 = x0 * ca + z0 * sa;
    const z1 = -x0 * sa + z0 * ca;
    const y2 = y0 * ct - z1 * st;
    const z2 = y0 * st + z1 * ct;
    const s = distance / (distance - z2);
    out.push({ x: x1 * s, y: -y2 * s, z: z2, scale: s });
  }
  return out;
}
