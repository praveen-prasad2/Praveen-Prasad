'use client';

import { X } from 'lucide-react';
import { Heart } from './doodles';

const MESSAGES = [
  'Full stack developer in India',
  'ProductShare — your products, one link',
  'Orbit is taking shape. More soon',
];

export default function Ticker() {
  // Two identical halves so the -50% loop is seamless.
  const run = [...MESSAGES, ...MESSAGES, ...MESSAGES];

  return (
    <div className="ticker" role="region" aria-label="Announcements">
      <p className="sr-only">{MESSAGES.join('. ')}</p>
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map((half) => (
          <div key={half} className="flex">
            {run.map((m, i) => (
              <span className="ticker-item" key={i}>
                {m}
                <Heart />
              </span>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        className="ticker-close"
        aria-label="Hide announcements"
        onClick={() => document.documentElement.classList.add('ticker-closed')}
      >
        <X size={16} />
      </button>
    </div>
  );
}
