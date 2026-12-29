import { EDGES, EDGES_OF, GRAPH_NODES, VISITOR, grownBy, inFilter, indexOf, neighbours } from './graph';
import { network } from './store';

/**
 * What every node and connection should look like right now, from the store: the filter, hover,
 * the open node, Grow mode, the AI's "thinking" nodes and the visitor. Renderers ease toward these
 * targets each frame, so every change animates.
 */

export type Targets = {
  /** Node brightness, 0 (gone) to ~1.4 (lit). */
  node: Float32Array;
  /** Node scale multiplier: 0 hides a node (Grow mode, visitor not joined yet). */
  scale: Float32Array;
  /** Connection opacity. */
  edge: Float32Array;
};

const N = GRAPH_NODES.length;
const E = EDGES.length;

export function computeTargets(out?: Targets): Targets {
  const t = out ?? { node: new Float32Array(N), scale: new Float32Array(N), edge: new Float32Array(E) };
  const s = network();
  const focus = s.selected ?? s.hovered ?? (s.mode === 'explore' ? s.focused : null);
  const focusIndex = focus ? (indexOf.get(focus) ?? -1) : -1;
  const near = new Set(focusIndex >= 0 ? [focusIndex, ...neighbours(focusIndex)] : []);
  const thinking = new Set(s.thinking.map((id) => indexOf.get(id) ?? -1));

  for (let i = 0; i < N; i++) {
    const n = GRAPH_NODES[i];
    let b = 0.78;
    if (n.status) b = 0.4;
    if (s.filter !== 'all') b = inFilter(n, s.filter) ? 1 : 0.12;
    if (focusIndex >= 0) b = near.has(i) ? (i === focusIndex ? 1.35 : 1) : s.selected ? 0.1 : Math.min(b, 0.35);
    if (thinking.has(i)) b = 1.4;
    t.node[i] = b;
    // The full network shows everything; Grow mode only what existed by the chosen year.
    const visible = i === VISITOR ? !!s.visitor : s.grow === null || grownBy(n, s.grow);
    t.scale[i] = visible ? 1 : 0;
  }
  // The "AI Engineer — in training" ghost only appears in Grow mode's "Next" step.
  const ghost = indexOf.get('ai-engineer');
  if (ghost !== undefined) t.scale[ghost] = s.grow === 'next' ? 1 : 0;

  for (let e = 0; e < E; e++) {
    const [a, b] = EDGES[e];
    let o = 0.15;
    if (s.filter !== 'all') o = inFilter(GRAPH_NODES[a], s.filter) && inFilter(GRAPH_NODES[b], s.filter) ? 0.4 : 0.03;
    if (focusIndex >= 0) o = a === focusIndex || b === focusIndex ? 0.8 : s.selected ? 0.02 : Math.min(o, 0.06);
    if (thinking.has(a) && thinking.has(b)) o = 0.8;
    else if (thinking.has(a) || thinking.has(b)) o = Math.max(o, 0.45);
    if (a === VISITOR || b === VISITOR) o = s.visitor ? 0.85 : 0;
    t.edge[e] = t.scale[a] && t.scale[b] ? o : 0;
  }
  return t;
}

/** Edges that currently connect two visible nodes (signals only travel on these). */
export const edgeVisible = (t: Targets) => (e: number) => t.edge[e] > 0;

/** Nodes in the active filter (ambient signals prefer them). */
export function filterPool(): number[] | undefined {
  const s = network();
  if (s.filter === 'all') return undefined;
  return GRAPH_NODES.map((n, i) => (inFilter(n, s.filter) ? i : -1)).filter((i) => i >= 0 && EDGES_OF[i].length > 0);
}

/** Ease `current` toward `target` (frame-rate independent). */
export function ease(current: Float32Array, target: Float32Array, dt: number, speed = 6) {
  const k = 1 - Math.exp(-speed * dt);
  for (let i = 0; i < current.length; i++) current[i] += (target[i] - current[i]) * k;
}
