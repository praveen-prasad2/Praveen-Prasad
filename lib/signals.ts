import { EDGES, EDGES_OF, GRAPH_NODES, colorOf } from './graph';
import { ping } from './sound';

/**
 * The signal engine, shared by the 3D and 2D renderers (only one runs at a time).
 * A signal is a pulse travelling along one connection. When it arrives it may fire onward to
 * another neighbour (a cascade), which is what makes the network look like it is thinking.
 * Renderers call `step(dt)` every frame and draw `active`.
 */

export type Signal = {
  edge: number;
  /** Travelling from edge[0] to edge[1] (1) or the other way (-1). */
  dir: 1 | -1;
  /** Progress along the edge, 0 → 1. */
  t: number;
  speed: number;
  color: string;
  /** How many more hops it may cascade. */
  hops: number;
};

export const MAX_SIGNALS = 140;
export const TRAIL = 4;

export const active: Signal[] = [];
let fired = 0;
/** Edges a signal may use right now (null = all). Set by the renderer from Grow mode and the visitor. */
let allowed: ((edge: number) => boolean) | null = null;

export const firedCount = () => fired;
export const setAllowedEdges = (fn: ((edge: number) => boolean) | null) => {
  allowed = fn;
};

/** Fire one signal from node `from` along `edge`. */
export function fireAlong(from: number, edge: number, hops = 1, speed = 1) {
  if (active.length >= MAX_SIGNALS || (allowed && !allowed(edge))) return;
  const [a] = EDGES[edge];
  active.push({ edge, dir: a === from ? 1 : -1, t: 0, speed: (0.55 + Math.random() * 0.35) * speed, color: colorOf(GRAPH_NODES[from]), hops });
  fired++;
}

/** Fire from a node to all (or up to `max`) of its neighbours. */
export function fireFrom(node: number, hops = 1, max = Infinity, speed = 1) {
  const edges = EDGES_OF[node];
  const order = max < edges.length ? [...edges].sort(() => Math.random() - 0.5).slice(0, max) : edges;
  for (const e of order) fireAlong(node, e, hops, speed);
}

/** A random signal somewhere in the network (ambient activity), optionally limited to some nodes. */
export function fireRandom(pool?: number[]) {
  const node = pool?.length ? pool[(Math.random() * pool.length) | 0] : (Math.random() * GRAPH_NODES.length) | 0;
  const edges = EDGES_OF[node];
  if (!edges.length) return;
  fireAlong(node, edges[(Math.random() * edges.length) | 0], 1 + ((Math.random() * 2) | 0));
}

/** Advance every signal. `onArrive` gets the node index a signal reached. */
export function step(dt: number, onArrive?: (node: number) => void) {
  for (let i = active.length - 1; i >= 0; i--) {
    const s = active[i];
    s.t += dt * s.speed;
    if (s.t < 1) continue;
    active.splice(i, 1);
    const [a, b] = EDGES[s.edge];
    const to = s.dir === 1 ? b : a;
    onArrive?.(to);
    ping();
    if (s.hops > 0 && Math.random() < 0.55) {
      const onward = EDGES_OF[to].filter((e) => e !== s.edge);
      if (onward.length) fireAlong(to, onward[(Math.random() * onward.length) | 0], s.hops - 1);
    }
  }
}

export function clearSignals() {
  active.length = 0;
}
