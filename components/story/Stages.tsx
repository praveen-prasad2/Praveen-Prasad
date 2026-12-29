import { STORY, type StepVisual } from '@/content/content';
import Bubble from './Bubble';
import { Shop, Wireframe } from './Shop';

/** The bubble's stages as still pictures. They are the whole story when motion is off. */

const { message: M } = STORY;

export function Live() {
  return (
    <Bubble live panel>
      <div className="panel-face">
        <Shop live />
      </div>
    </Bubble>
  );
}

function Plan() {
  return (
    <Bubble contentClassName="p-5 pt-6 sm:p-8">
      <p className="font-display text-[1.45rem] font-medium leading-[1.3] tracking-[-0.02em] sm:text-[1.9rem]">
        {M.before}
        {M.words.map((w) => (
          <span key={w}>
            <span className="border-b-[3px] border-ink font-semibold">{w}</span>{' '}
          </span>
        ))}
        <span className="whitespace-nowrap">{M.after.trim()}</span>
      </p>
      <ul className="mt-6 space-y-2.5 sm:mt-8">
        {STORY.plan.map((p) => (
          <li key={p.word} className="grid grid-cols-[92px_1fr] items-center rounded-xl bg-surface px-3 py-3.5 sm:grid-cols-[124px_1fr] sm:px-4 sm:py-4">
            <span>
              <span className="rounded-md bg-idea px-2 py-1 text-[15px] font-semibold sm:text-[17px]">{p.word}</span>
            </span>
            <span className="font-display text-[1.05rem] font-semibold leading-tight tracking-[-0.015em] sm:text-[1.35rem]">{p.feature}</span>
          </li>
        ))}
      </ul>
    </Bubble>
  );
}

/** Half sketch, half finished screen: the same boxes on both sides of the cut. */
function Design() {
  return (
    <Bubble panel>
      <div className="panel-face">
        <Wireframe />
        <div className="absolute inset-0 rounded-panel bg-surface shadow-[inset_0_0_0_1.5px_#C5CED8]" style={{ clipPath: 'polygon(56% 0, 100% 0, 100% 100%, 33% 100%)' }}>
          <Shop />
        </div>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M56 0 33 100" stroke="#11161D" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </Bubble>
  );
}

const ROWS = [70, 165, 260, 355];
const FACES: Record<number, React.ReactNode> = {
  1: (
    <div className="layer-face bg-[#EDF1F5]">
      <svg viewBox="0 0 560 424" fill="none" stroke="#11161D" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 80h110l50 50v220H50zM160 80v50h50M85 190h90M85 235h90M85 280h60M245 215h60M285 193l22 22-22 22" />
        {[90, 185, 280].map((y) => (
          <g key={y}>
            <rect x="345" y={y} width="170" height="66" rx="10" />
            <path d={`M370 ${y + 33}h90`} />
          </g>
        ))}
      </svg>
    </div>
  ),
  2: (
    <div className="layer-face bg-slate-2">
      <svg viewBox="0 0 560 424" fill="none" stroke="#3B4A5C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {ROWS.map((y, i) => (
          <path key={y} d={`M40 ${y}H510${i % 2 ? `M62 ${y - 20} 40 ${y} 62 ${y + 20}` : `M488 ${y - 20} 510 ${y} 488 ${y + 20}`}`} />
        ))}
      </svg>
    </div>
  ),
  3: (
    <div className="layer-face bg-ink-soft !shadow-none">
      <svg viewBox="0 0 560 424">
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <rect key={r} x="24" y={24 + r * 64} width="512" height="50" rx="7" fill={r ? '#3A495A' : '#6A7B8D'} />
        ))}
      </svg>
    </div>
  ),
};

/** Where the joining lines leave each layer: points along its front edge, in the 680-wide drawing. */
const PORTS = [170, 300, 430].map((u) => [0.5664 * u + 0.2522 * 424, 92 - 0.1482 * u + 0.3329 * 424]);

function Lines({ from }: { from: number }) {
  return (
    <svg className="layers-lines" viewBox="0 0 680 560" fill="none">
      {PORTS.map(([x, y]) => (
        <g key={x}>
          <path className="layers-flow" d={`M${x} ${y + from * 76}v76`} stroke="#11161D" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
          <circle cx={x} cy={y + (from + 1) * 76} r="4" fill="#11161D" />
        </g>
      ))}
    </svg>
  );
}

function Layer({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <div className="layer" style={{ '--i': i } as React.CSSProperties}>
      {children}
    </div>
  );
}

function Build() {
  return (
    <div className="layers">
      <div className="layers-stage">
        <Layer i={4}>
          <div className="bubble bubble-panel h-full">
            <span className="bubble-sheet" />
            <svg className="bubble-tail" viewBox="0 0 62 46">
              <path d="M0 0H62V1C44 1 22 23 9 41 5 47 0 45 0 38Z" />
            </svg>
          </div>
        </Layer>
        {[3, 2, 1].map((i) => (
          <div key={i}>
            <Lines from={i} />
            <Layer i={i}>{FACES[i]}</Layer>
          </div>
        ))}
        <Lines from={0} />
        <Layer i={0}>
          <div className="layer-face bg-surface">
            <Shop />
          </div>
        </Layer>
        {STORY.layers.map((l, i) => (
          <div key={l.name} className="layer-label" style={{ '--i': i } as React.CSSProperties}>
            <b>{l.name}</b>
            <span>{l.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Launch() {
  return (
    <div className="relative pb-6">
      <Live />
      <p className="absolute bottom-0 right-0 rounded-[18px_18px_18px_3px] bg-idea px-4 py-2.5 font-display text-[1.05rem] font-medium leading-tight sm:-right-4 sm:text-[1.2rem]">{STORY.nextIdea}</p>
    </div>
  );
}

const VISUALS: Record<StepVisual, () => React.JSX.Element> = { plan: Plan, design: Design, build: Build, launch: Launch };

/** One stage, described once for screen readers. */
export function Stage({ visual, alt }: { visual: StepVisual; alt: string }) {
  const Visual = VISUALS[visual];
  return (
    <div role="img" aria-label={alt}>
      <div aria-hidden="true">
        <Visual />
      </div>
    </div>
  );
}
