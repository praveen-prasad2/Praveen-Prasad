import { EDGES, GRAPH_NODES, VISITOR, VISITOR_EDGE, indexOf, neighbours } from './graph';
import { active, fireAlong, fireFrom, fireRandom, setAllowedEdges, step } from './signals';
import { network, useNetwork } from './store';
import { computeTargets, ease, filterPool, type Targets } from './visuals';

/**
 * The network's per-frame brain, shared by the 3D and 2D renderers. Each frame it eases every node
 * and connection toward its target look, plays the opening build-up, fires ambient, hover and
 * "thinking" signals, and notices when the visitor goes idle. Renderers call `frame(dt)` and draw `live`.
 */

const N = GRAPH_NODES.length;
const E = EDGES.length;

/** Breadth-first order from Praveen outward: the opening animation grows the network in this order. */
const INTRO_ORDER = (() => {
  const order = new Float32Array(N).fill(1);
  const start = indexOf.get('praveen') ?? 0;
  const seen = new Set([start]);
  let frontier = [start];
  let rank = 0;
  const ranks: number[] = new Array(N).fill(-1);
  while (frontier.length) {
    const next: number[] = [];
    for (const i of frontier) {
      ranks[i] = rank++;
      for (const j of neighbours(i)) if (!seen.has(j)) (seen.add(j), next.push(j));
    }
    frontier = next;
  }
  for (let i = 0; i < N; i++) if (ranks[i] < 0) ranks[i] = rank++;
  for (let i = 0; i < N; i++) order[i] = ranks[i] / rank;
  return order;
})();

export const INTRO_SECONDS = 1.9;
export const IDLE_AFTER = 8000;

export const live = {
  node: new Float32Array(N),
  scale: new Float32Array(N),
  edge: new Float32Array(E),
  /** A short flash when a signal arrives at a node. */
  flash: new Float32Array(N),
  targets: null as Targets | null,
  dirty: true,
  /** Opening animation progress, 0 → 1. */
  intro: 0,
  /** Node nearest the cursor in the hero (it glows). */
  cursorNode: -1,
  lastInput: 0,
  idle: false,
  /** How far the visitor's connection has drawn, 0 → 1. */
  visitorDraw: 0,
  time: 0,
  timers: { ambient: 0, hover: 0, thinking: 0, visitor: 0 },
  visitorPulses: 0,
};

let started = false;
let unsubscribe: (() => void) | null = null;

/** Start listening to the store. Safe to call more than once. */
export function startEngine() {
  if (started) return;
  started = true;
  live.lastInput = performance.now();
  unsubscribe = useNetwork.subscribe((s, prev) => {
    live.dirty = true;
    if (s.visitor && !prev.visitor) {
      live.visitorDraw = 0;
      live.visitorPulses = 4;
      live.timers.visitor = -0.9;
    }
  });
  if (network().reducedMotion) live.intro = 1;
}

export function stopEngine() {
  unsubscribe?.();
  unsubscribe = null;
  started = false;
}

/** Skip the opening animation (repeat visits, reduced motion). */
export const skipIntro = () => {
  live.intro = 1;
};

/** Anything the visitor does resets the idle timer. */
export const touch = () => {
  live.lastInput = performance.now();
  live.idle = false;
};

/** Scale of node i during the opening: nodes pop in from the centre outward. */
const introScale = (i: number) => Math.min(1, Math.max(0, (live.intro * 1.45 - INTRO_ORDER[i] * 0.85) * 5));
const introEdge = (e: number) => Math.min(introScale(EDGES[e][0]), introScale(EDGES[e][1]), Math.max(0, (live.intro - 0.35) * 2.2));

export function frame(dt: number) {
  const s = network();
  live.time += dt;
  const motion = !s.reducedMotion;

  if (live.dirty || !live.targets) {
    live.targets = computeTargets(live.targets ?? undefined);
    live.dirty = false;
    const t = live.targets;
    setAllowedEdges((e) => t.edge[e] > 0);
  }
  const t = live.targets;

  // Opening: grow from the centre, then the first signal crosses the whole network.
  if (live.intro < 1) {
    const before = live.intro;
    live.intro = Math.min(1, live.intro + dt / INTRO_SECONDS);
    if (before < 0.82 && live.intro >= 0.82 && motion) fireFrom(indexOf.get('praveen') ?? 0, 4, Infinity, 1.4);
  }

  // Ease toward the targets (multiplied by the opening animation).
  const speed = motion ? 5 : 1000;
  ease(live.node, t.node, dt, speed);
  ease(live.edge, t.edge, dt, speed);
  ease(live.scale, t.scale, dt, motion ? 4 : 1000);
  if (live.intro < 1) {
    for (let i = 0; i < N; i++) live.scale[i] = Math.min(live.scale[i], introScale(i) * t.scale[i]);
    for (let e = 0; e < E; e++) live.edge[e] = Math.min(live.edge[e], introEdge(e) * t.edge[e]);
  }
  for (let i = 0; i < N; i++) live.flash[i] = Math.max(0, live.flash[i] - dt * 2.5);

  // The visitor's connection draws in, then pulses run along it.
  if (s.visitor) {
    live.visitorDraw = Math.min(1, live.visitorDraw + dt * (motion ? 0.9 : 100));
    live.timers.visitor += dt;
    if (live.visitorPulses > 0 && live.visitorDraw >= 1 && live.timers.visitor > 0) {
      fireAlong(VISITOR, VISITOR_EDGE, 3, 0.8);
      live.flash[VISITOR] = 1;
      live.visitorPulses--;
      live.timers.visitor = -1.8;
    }
  }

  if (!motion) {
    active.length = 0;
    return;
  }

  live.idle = performance.now() - live.lastInput > IDLE_AFTER;

  // Ambient activity: always a little, more when idle.
  const lite = s.renderer !== '3d';
  live.timers.ambient += dt;
  const every = live.idle ? 0.16 : lite ? 0.55 : 0.32;
  if (live.timers.ambient > every && live.intro >= 1) {
    live.timers.ambient = 0;
    fireRandom(filterPool());
  }

  // Hovered or open node: keep sending signals to its neighbours.
  const focus = s.hovered ?? s.selected;
  live.timers.hover += dt;
  if (focus && live.timers.hover > 0.75) {
    live.timers.hover = 0;
    const i = indexOf.get(focus);
    if (i !== undefined) fireFrom(i, 1);
  }

  // The AI is answering: its source nodes fire at each other.
  live.timers.thinking += dt;
  if (s.thinking.length && live.timers.thinking > 0.22) {
    live.timers.thinking = 0;
    const i = indexOf.get(s.thinking[(Math.random() * s.thinking.length) | 0]);
    if (i !== undefined) fireFrom(i, 2, 2, 1.3);
  }

  step(dt, (node) => {
    live.flash[node] = 1;
  });
}

/** Fire from the node nearest the cursor (hero interaction). */
export function cursorFire(node: number) {
  if (network().reducedMotion || node < 0) return;
  fireFrom(node, 1, 4);
  live.flash[node] = Math.max(live.flash[node], 0.6);
}

export { VISITOR };
