import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/**
 * The scroll story: one bubble, four steps, on a timeline of 100 units (25 per step, each ending in a rest).
 *
 * GSAP moves plain numbers in `S`; `draw` writes them as transform, opacity and clip-path. Positions are in
 * cqw (percent of the stage width), so the story survives a resize without being rebuilt.
 */

/** Each layer laid flat, as in the still picture (story.css .layer), scaled to the stage. */
const FLAT = [0.4664, -0.122, 0.2077, 0.2741];
const LAYER_TOP = 13.53;
const LAYER_GAP = 11.18;

type Box = { x: number; y: number; w: number; h: number };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function scrollStory(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  const stage = root.querySelector<HTMLElement>('.story')!;
  const track = root.querySelector<HTMLElement>('.how-track')!;
  const part = (name: string) => stage.querySelector<HTMLElement>(`[data-part='${name}']`)!;
  const ui = [...stage.querySelectorAll<HTMLElement>('.story-ui .shop-head, .story-ui .shop-import, .story-ui .shop-card')];
  const draft = stage.querySelector<HTMLElement>('.story-ui .shop-draft')!;
  const lines = [...stage.querySelectorAll<HTMLElement>("[data-part='underline']")];
  const touched = new Set<HTMLElement>();

  /* Where things sit now, before anything has moved. */
  const frame = stage.getBoundingClientRect();
  const box = (el: Element): Box => {
    const r = el.getBoundingClientRect();
    const k = 100 / frame.width;
    return { x: (r.left - frame.left) * k, y: (r.top - frame.top) * k, w: r.width * k, h: r.height * k };
  };
  const mid = (b: Box) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });
  const names = [0, 1, 2].map((i) => part(`tag${i}`).textContent!);
  const message = box(part('message'));
  const smallMessage = { x: 5.4, y: 4.4, s: 0.6 };
  /** A word's place once the message has shrunk to the top of the bubble. */
  const inMessage = names.map((n) => {
    const w = mid(box(stage.querySelector(`[data-word='${n}']`)!));
    return { x: smallMessage.x + (w.x - message.x) * smallMessage.s, y: smallMessage.y + (w.y - message.y) * smallMessage.s };
  });
  const rows = [0, 1, 2].map((i) => box(part(`row${i}`)));
  const tagWidth = [0, 1, 2].map((i) => box(part(`tag${i}`)).w);
  const wire = part('wire');
  const link = box(wire.querySelector('.shop-link')!);
  const strip = box(wire.querySelector('.shop-import')!);
  const cards = [...wire.querySelectorAll('.shop-card')].map(box);
  const pic = mid(box(wire.querySelectorAll('.shop-pic')[1]));
  /** The part of the sketch each plan row becomes, and where its word rests there. */
  const targets: Box[] = [link, strip, { x: cards[0].x, y: cards[0].y, w: cards[2].x + cards[2].w - cards[0].x, h: cards[0].h }];
  const rests = [{ x: link.x + link.w * 0.64, y: mid(link).y }, { x: strip.x + strip.w - 8, y: mid(strip).y }, pic];

  /* Everything that moves, as numbers. */
  const S = {
    sheet: 0,
    message: { x: 0, y: 0, s: 1, o: 1 },
    underline: 0,
    rest: 1,
    tag: inMessage.map((p) => ({ ...p, s: smallMessage.s, o: 0 })),
    row: rows.map(() => ({ t: 0, o: 0 })),
    feature: [{ o: 0 }, { o: 0 }, { o: 0 }],
    panel: 0,
    wire: 1,
    ui: ui.map(() => ({ p: 0 })),
    stack: 0,
    tilt: 0,
    gap: [0, 1, 2, 3, 4].map(() => ({ g: 0 })),
    lines: [0, 1, 2, 3].map(() => ({ o: 0 })),
    label: [0, 1, 2, 3, 4].map(() => ({ o: 0 })),
    live: 0,
    next: { o: 0, y: 12 },
  };

  const last = new Map<string, string>();
  const set = (key: string, el: HTMLElement, prop: 'transform' | 'opacity' | 'clipPath', value: string) => {
    if (last.get(key + prop) === value) return;
    last.set(key + prop, value);
    touched.add(el);
    el.style[prop] = value;
  };
  const n = (v: number) => String(Math.round(v * 1000) / 1000);
  const parts = new Map<string, HTMLElement>();
  const get = (name: string) => parts.get(name) ?? (parts.set(name, part(name)), parts.get(name)!);
  const fade = (name: string, o: number) => set(name, get(name), 'opacity', n(o));

  const draw = () => {
    const c = 1 - S.sheet;
    set('sheet', get('sheet'), 'clipPath', S.sheet === 1 ? 'none' : `inset(${n(c * 35.3)}cqw ${n(c * 10.7)}% 0 0 round calc(${n(c * 6.8)}cqw + ${n(S.sheet * 14)}px) calc(${n(c * 6.8)}cqw + ${n(S.sheet * 14)}px) calc(${n(c * 6.8)}cqw + ${n(S.sheet * 14)}px) 0)`);
    set('message', get('message'), 'transform', `translate(${n(S.message.x)}cqw, ${n(S.message.y)}cqw) scale(${n(S.message.s)})`);
    fade('message', S.message.o);
    fade('rest0', S.rest);
    fade('rest1', S.rest);
    lines.forEach((l, i) => set(`u${i}`, l, 'transform', `scaleX(${n(S.underline)})`));
    S.tag.forEach((t, i) => {
      set(`tag${i}`, get(`tag${i}`), 'transform', `translate(${n(t.x)}cqw, ${n(t.y)}cqw) translate(-50%, -50%) scale(${n(t.s)})`);
      fade(`tag${i}`, t.o);
    });
    S.row.forEach((r, i) => {
      const a = rows[i];
      const b = targets[i];
      set(`row${i}`, get(`row${i}`), 'transform', `translate(${n((b.x - a.x) * r.t)}cqw, ${n((b.y - a.y) * r.t)}cqw) scale(${n(mix(1, b.w / a.w, r.t))}, ${n(mix(1, b.h / a.h, r.t))})`);
      fade(`row${i}`, r.o);
      fade(`feature${i}`, S.feature[i].o);
    });
    fade('panel', S.panel);
    fade('wire', S.wire);
    S.ui.forEach((u, i) => set(`ui${i}`, ui[i], 'clipPath', `inset(0 ${n((1 - u.p) * 100)}% 0 0)`));
    S.gap.forEach((g, i) => {
      const [a, b, cc, d] = FLAT;
      const t = S.tilt;
      set(`layer${i}`, get(`layer${i}`), 'transform', t === 0 ? 'none' : `translate(0, ${n(t * (LAYER_TOP + (1 - S.gap[0].g) * 18 + g.g * i * LAYER_GAP))}cqw) matrix(${n(mix(1, a, t))}, ${n(b * t)}, ${n(cc * t)}, ${n(mix(1, d, t))}, 0, 0)`);
      if (i > 0 && i < 4) fade(`layer${i}`, S.stack);
      fade(`label${i}`, S.label[i].o);
    });
    S.lines.forEach((l, i) => fade(`lines${i}`, l.o));
    fade('green', S.live);
    set('draft', draft, 'opacity', S.live > 0 ? '0' : '1');
    set('next', get('next'), 'transform', `translateY(${n(S.next.y)}px)`);
    fade('next', S.next.o);
  };

  const tl = gsap.timeline({ defaults: { ease: 'power1.inOut' }, onUpdate: draw });
  const to = (target: object, at: number, dur: number, vars: gsap.TweenVars) => tl.to(target, { duration: dur, ...vars }, at);

  /* Understand: the bubble makes room, and three words lift out into a plan. */
  to(S, 3, 6, { sheet: 1 });
  to(S.message, 3, 6, { x: smallMessage.x - message.x, y: smallMessage.y - message.y, s: smallMessage.s });
  to(S, 7, 2.5, { underline: 1 });
  // The other words step back while the three leave. The lowest row goes first, so no word crosses another.
  to(S, 8.5, 1, { rest: 0.25 });
  to(S, 14, 1.5, { rest: 1 });
  S.tag.forEach((t, i) => {
    const at = 9.5 + (2 - i) * 1.2;
    to(S.row[i], at, 2, { o: 1 });
    to(t, at, 0.1, { o: 1 });
    to(t, at, 3, { x: rows[i].x + 3 + (tagWidth[i] * 0.41) / 2, y: mid(rows[i]).y, s: 0.41 });
    to(S.feature[i], at + 2.2, 1.5, { o: 1 });
  });

  /* Design: each row moves to its place on the screen, which then fills in. */
  to(S.message, 26, 1.5, { o: 0 });
  S.feature.forEach((f) => to(f, 26, 1.5, { o: 0 }));
  S.row.forEach((r, i) => {
    to(r, 27.5, 5, { t: 1 });
    to(S.tag[i], 27.5, 5, { ...rests[i], s: 0.36 });
  });
  to(S, 32, 2.5, { panel: 1 });
  S.row.forEach((r) => to(r, 34.5, 0.1, { o: 0 }));
  [[0], [1], [2, 3, 4]].forEach((group, g) => {
    const at = 38.5 + g * 2.4;
    to(S.tag[g], at - 0.8, 0.9, { o: 0 });
    group.forEach((u, k) => to(S.ui[u], at + k * 0.6, 2.6, { p: 1, ease: 'power1.out' }));
  });
  to(S, 47.5, 0.8, { wire: 0 });

  /* Build: the screen tilts, and what is behind it comes into view. */
  // The hidden layers only exist while the stack is open, so their edges never show behind the flat screen.
  to(S, 51, 5.5, { tilt: 1 });
  to(S, 56.5, 0.01, { stack: 1 });
  S.gap.forEach((g) => to(g, 56.6, 6, { g: 1 }));
  S.label.forEach((l, i) => to(l, 60 + i * 0.9, 1.6, { o: 1 }));
  S.lines.forEach((l) => to(l, 62, 2, { o: 1 }));

  /* Launch: the layers close from the bottom up, and only then does it go live. */
  S.lines.forEach((l) => to(l, 75.5, 1.2, { o: 0 }));
  [4, 3, 2, 1, 0].forEach((i, k) => {
    to(S.label[i], 76 + k * 0.9, 1.2, { o: 0 });
    to(S.gap[i], 76.5 + k * 1.1, 3.4, { g: 0 });
  });
  to(S, 84.5, 5, { tilt: 0 });
  to(S, 84.4, 0.01, { stack: 0 });
  to(S, 90, 1, { live: 1, ease: 'none' });
  to(S.next, 92.5, 2, { o: 1, y: 0, ease: 'power1.out' });
  tl.set({}, {}, 100);

  const lenis = new Lenis({ lerp: 0.14 });
  const tick = (time: number) => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const trigger = ScrollTrigger.create({
    trigger: track,
    start: 'top top',
    end: 'bottom bottom',
    animation: tl,
    scrub: true,
    onUpdate: (self) => {
      const step = String(Math.min(3, Math.floor(self.progress * 4)));
      if (root.dataset.step !== step) root.dataset.step = step;
    },
  });
  draw();

  return () => {
    trigger.kill();
    tl.kill();
    gsap.ticker.remove(tick);
    lenis.destroy();
    touched.forEach((el) => ['transform', 'opacity', 'clip-path'].forEach((p) => el.style.removeProperty(p)));
    root.dataset.step = '0';
  };
}
