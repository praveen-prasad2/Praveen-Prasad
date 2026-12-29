'use client';

import { useEffect, useRef } from 'react';
import { EDGES, GRAPH_NODES, VISITOR, VISITOR_EDGE, colorOf, sizeOf } from '@/lib/graph';
import { frame, live } from '@/lib/engine';
import { getLayout } from '@/lib/layout';
import { screen } from '@/lib/screen';
import { TRAIL, active } from '@/lib/signals';
import { network, useNetwork } from '@/lib/store';
import { syncLabels } from './Labels';

const N = GRAPH_NODES.length;
const COLORS = GRAPH_NODES.map(colorOf);

/** A soft glow sprite per colour, drawn once (cheaper than canvas shadows on phones). */
function glowSprite(color: string) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, color + 'aa');
  grad.addColorStop(0.35, color + '33');
  grad.addColorStop(1, color + '00');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}

/**
 * The same network on a 2D canvas, for phones and low-power devices: the 3D layout projected with a
 * slow turn, glowing nodes, fading connections and the same signals. Tap a node to open it.
 */
export default function Network2D() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const set = useNetwork((s) => s.set);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext('2d')!;
    const p = getLayout();
    const sprites = new Map(COLORS.map((c) => [c, glowSprite(c)]));
    let w = 0;
    let h = 0;
    let angle = 0.35;
    let raf = 0;
    let last = performance.now();
    let ready = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const sx = new Float32Array(N);
    const sy = new Float32Array(N);
    const ss = new Float32Array(N);

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const s = network();
      if (!s.stageVisible && s.mode !== 'explore') return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      frame(dt);
      if (!s.reducedMotion && !s.selected) angle += dt * (live.idle ? 0.08 : 0.035);

      // Project: turn around the vertical axis, tilt a little, fit the shorter side.
      const fit = (Math.min(w, h * 1.2) / 2 / 12) * (s.mode === 'explore' ? 1 : 0.95);
      const cx = w / 2;
      const cy = h / 2 + (s.mode === 'hero' ? h * 0.08 : 0);
      const ca = Math.cos(angle);
      const sa = Math.sin(angle);
      for (let i = 0; i < N; i++) {
        const x = p[i * 3] * ca + p[i * 3 + 2] * sa;
        const z = -p[i * 3] * sa + p[i * 3 + 2] * ca;
        const persp = 30 / (30 - z);
        sx[i] = cx + x * fit * persp;
        sy[i] = cy - p[i * 3 + 1] * fit * persp;
        ss[i] = persp;
        screen.x[i] = sx[i];
        screen.y[i] = sy[i];
        screen.r[i] = live.scale[i] > 0.05 ? 3.2 * sizeOf(GRAPH_NODES[i]) * persp * live.scale[i] : 0;
        screen.depth[i] = Math.min(1, 0.45 + (persp - 0.7) * 1.4);
      }

      ctx.fillStyle = '#05080A';
      ctx.fillRect(0, 0, w, h);

      // Connections.
      ctx.lineWidth = 1;
      EDGES.forEach(([a, b], e) => {
        const alpha = live.edge[e];
        if (alpha < 0.01) return;
        let bx = sx[b];
        let by = sy[b];
        if (e === VISITOR_EDGE) {
          const from = a === VISITOR ? b : a;
          const to = a === VISITOR ? a : b;
          bx = sx[from] + (sx[to] - sx[from]) * live.visitorDraw;
          by = sy[from] + (sy[to] - sy[from]) * live.visitorDraw;
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = COLORS[from];
          ctx.beginPath();
          ctx.moveTo(sx[from], sy[from]);
          ctx.lineTo(bx, by);
          ctx.stroke();
          return;
        }
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = COLORS[a];
        ctx.beginPath();
        ctx.moveTo(sx[a], sy[a]);
        ctx.lineTo(bx, by);
        ctx.stroke();
      });

      // Nodes, far ones first.
      const order = Array.from({ length: N }, (_, i) => i).sort((i, j) => ss[i] - ss[j]);
      for (const i of order) {
        const r = screen.r[i];
        if (r <= 0) continue;
        const n = GRAPH_NODES[i];
        let b = Math.min(1.4, live.node[i] + live.flash[i] * 0.6);
        if (n.status) b *= 0.55 + 0.45 * Math.sin(live.time * 1.6) ** 2;
        const depth = screen.depth[i];
        ctx.globalAlpha = Math.min(1, b * depth);
        const sprite = sprites.get(COLORS[i])!;
        const gr = r * 4.5;
        ctx.drawImage(sprite, sx[i] - gr, sy[i] - gr, gr * 2, gr * 2);
        ctx.fillStyle = COLORS[i];
        ctx.beginPath();
        ctx.arc(sx[i], sy[i], r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = COLORS[i];
        ctx.lineWidth = 1;
        ctx.setLineDash(n.status ? [3, 3] : []);
        ctx.beginPath();
        ctx.arc(sx[i], sy[i], r * 1.7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Signals with short trails.
      for (const sig of active) {
        const [a, b] = EDGES[sig.edge];
        const from = sig.dir === 1 ? a : b;
        const to = sig.dir === 1 ? b : a;
        for (let j = TRAIL - 1; j >= 0; j--) {
          const t = Math.max(0, sig.t - j * 0.045);
          ctx.globalAlpha = 1 - j * 0.22;
          ctx.fillStyle = j === 0 ? '#ffffff' : sig.color;
          ctx.beginPath();
          ctx.arc(sx[from] + (sx[to] - sx[from]) * t, sy[from] + (sy[to] - sy[from]) * t, 2.2 - j * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      syncLabels();

      if (!ready) {
        ready = true;
        set({ ready: true });
      }
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [set]);

  return <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
