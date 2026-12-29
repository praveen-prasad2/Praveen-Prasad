import { GRAPH_NODES } from './graph';

/**
 * Where each node is on screen right now, in CSS pixels relative to the stage. The active renderer
 * (3D or 2D) writes it every frame; pointer picking, labels and keyboard navigation read it.
 */

const N = GRAPH_NODES.length;
export const screen = {
  x: new Float32Array(N),
  y: new Float32Array(N),
  /** On-screen radius of the node in pixels (0 when hidden or behind the camera). */
  r: new Float32Array(N),
  /** 1 near the camera, fading toward 0 into the fog. */
  depth: new Float32Array(N),
};

/** The visible node nearest to a point, within `reach` pixels of its edge. */
export function nearest(px: number, py: number, reach: number) {
  let best = -1;
  let bestD = Infinity;
  for (let i = 0; i < N; i++) {
    if (screen.r[i] <= 0) continue;
    const d = Math.hypot(screen.x[i] - px, screen.y[i] - py) - screen.r[i];
    if (d < reach && d < bestD) {
      best = i;
      bestD = d;
    }
  }
  return best;
}

/** From node `from`, the candidate whose screen direction best matches an arrow key. */
export function inDirection(from: number, candidates: number[], dx: number, dy: number) {
  let best = -1;
  let bestScore = -Infinity;
  for (const c of candidates) {
    if (screen.r[c] <= 0) continue;
    const vx = screen.x[c] - screen.x[from];
    const vy = screen.y[c] - screen.y[from];
    const len = Math.hypot(vx, vy) || 1;
    const alignment = (vx * dx + vy * dy) / len;
    if (alignment <= 0.2) continue;
    const score = alignment * 2 - len / 600;
    if (score > bestScore) {
      best = c;
      bestScore = score;
    }
  }
  return best;
}
