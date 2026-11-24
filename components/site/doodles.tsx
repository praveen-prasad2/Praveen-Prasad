/** Hand-drawn bits shared across sections. Paths are seeded so server and client draw the same squiggles. */

export const STAR_PATH =
  'M12 0 L13.6 8.2 L21.2 4.8 L15.8 11 L24 12 L15.8 13 L21.2 19.2 L13.6 15.8 L12 24 L10.4 15.8 L2.8 19.2 L8.2 13 L0 12 L8.2 11 L2.8 4.8 L10.4 8.2 Z';

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d={STAR_PATH} />
    </svg>
  );
}

export function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 21.6 10.6 20.3C5.4 15.6 2 12.5 2 8.7 2 5.6 4.4 3.2 7.5 3.2c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1 3.1 0 5.5 2.4 5.5 5.5 0 3.8-3.4 6.9-8.6 11.6L12 21.6Z" />
    </svg>
  );
}

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** A wobbly, roughly vertical marker line in a 100×100 box. */
export function wave(x: number, y0: number, y1: number, amp: number, seed: number) {
  const rand = seeded(seed);
  const points: [number, number][] = [];
  const steps = 9;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = y0 + (y1 - y0) * t;
    const px = x + Math.sin(t * Math.PI * (2 + rand())) * amp + (rand() - 0.5) * amp * 0.6;
    points.push([px, y]);
  }
  let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    const [px, py] = points[i - 1];
    const [cx, cy] = points[i];
    d += ` Q${px.toFixed(1)} ${py.toFixed(1)} ${((px + cx) / 2).toFixed(1)} ${((py + cy) / 2).toFixed(1)}`;
  }
  const [lx, ly] = points[points.length - 1];
  return `${d} L${lx.toFixed(1)} ${ly.toFixed(1)}`;
}

export const ZIG_PATH = 'M1 9 L5 2 L9 9 L13 2 L17 9 L21 2 L25 9';

export function Zig({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 26 11" className="zig" style={style} aria-hidden="true">
      <path d={ZIG_PATH} />
    </svg>
  );
}
