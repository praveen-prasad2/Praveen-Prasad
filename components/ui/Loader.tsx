'use client';

import { COPY } from '@/data/network';
import { NODE_COUNT } from '@/lib/graph';
import { skipIntro } from '@/lib/engine';

/**
 * "initializing network..." — a black screen where three monospace lines type out while the scene
 * loads, then fades to reveal the network building itself. Pure CSS (globals.css), so it starts before
 * JavaScript; the boot script only shows it in Network view, and repeat visitors get a Skip button.
 */
export default function Loader() {
  const lines = COPY.loader.lines.map((l) => l.replace('{nodes}', String(NODE_COUNT)));
  const skip = () => {
    document.documentElement.classList.add('boot-skip');
    skipIntro();
  };
  return (
    <div id="loader" role="status" aria-label={COPY.loader.status} className="fixed inset-0 z-[90] flex-col items-start justify-end bg-void p-8 md:p-14">
      <div className="font-mono text-sm text-ink-muted md:text-base">
        {lines.map((line, i) => (
          <span key={line} className="type-line" style={{ animationDelay: `${0.1 + i * 0.45}s` }}>
            {line}
          </span>
        ))}
      </div>
      <button type="button" data-skip onClick={skip} className="label absolute right-8 top-8 rounded-panel border border-line px-3 py-2 hover:text-ink md:right-14 md:top-10">
        {COPY.loader.skip}
      </button>
    </div>
  );
}
