import { STORY } from '@/content/content';
import { Shop, Wireframe } from './Shop';
import { FACES, Lines } from './Stages';
import './how.css';

const TAIL = 'M0 0H62V1C44 1 22 23 9 41 5 47 0 45 0 38Z';
const { before, words, after } = STORY.message;

/** The three words, in the order of the plan: sending, PDFs, product. */
const PLAN = STORY.plan;
const Word = ({ children }: { children: string }) => (
  <span className="story-word" data-word={children}>
    {children}
    <i data-part="underline" />
  </span>
);

/**
 * One bubble for all four steps, used on wide screens. `data-part` marks what HowMotion.tsx moves; every
 * position is a percentage of the width (cqw), so nothing needs measuring again when the window changes.
 * Before the script runs, CSS shows the first picture: the message in its bubble.
 */
export default function Story() {
  return (
    <div className="story" aria-hidden="true">
      <div className="story-layer" data-part="layer4">
        <div className="bubble bubble-panel h-full">
          <span className="bubble-sheet story-sheet" data-part="sheet" />
          <svg className="bubble-tail" viewBox="0 0 62 46">
            <path d={TAIL} />
          </svg>
          <div className="story-live" data-part="green">
            <span className="bubble-sheet" />
            <svg className="bubble-tail" viewBox="0 0 62 46">
              <path d={TAIL} />
            </svg>
          </div>
        </div>
      </div>
      {[3, 2, 1].map((i) => (
        <div key={i}>
          <div className="story-lines" data-part={`lines${i}`}>
            <Lines from={i} />
          </div>
          <div className="story-layer story-hidden" data-part={`layer${i}`}>
            {FACES[i]}
          </div>
        </div>
      ))}
      <div className="story-lines" data-part="lines0">
        <Lines from={0} />
      </div>
      <div className="story-layer" data-part="layer0">
        <div className="panel-face story-hidden" data-part="panel">
          <div data-part="wire">
            <Wireframe />
          </div>
          <div className="story-ui is-live">
            <Shop live draftFirst />
          </div>
        </div>
      </div>

      {PLAN.map((p, i) => (
        <div key={p.word} className="story-row story-hidden" data-part={`row${i}`} style={{ top: `${25.5 + i * 14.8}cqw` }} />
      ))}
      {PLAN.map((p, i) => (
        <span key={p.word} className="story-feature story-hidden" data-part={`feature${i}`} style={{ top: `${25.5 + i * 14.8}cqw` }}>
          {p.feature}
        </span>
      ))}
      {PLAN.map((p, i) => (
        <span key={p.word} className="story-tag story-hidden" data-part={`tag${i}`}>
          {p.word}
        </span>
      ))}
      <div className="story-message" data-part="message">
        <div>
          <span data-part="rest0">{before}</span>
          <Word>{words[0]}</Word>
        </div>
        <div>
          <Word>{words[1]}</Word> <Word>{words[2]}</Word>
        </div>
        <div data-part="rest1">{after.trim()}</div>
      </div>

      {STORY.layers.map((l, i) => (
        <div key={l.name} className="layer-label story-hidden" data-part={`label${i}`} style={{ '--i': i } as React.CSSProperties}>
          <b>{l.name}</b>
          <span>{l.text}</span>
        </div>
      ))}
      <p className="next-idea story-hidden" data-part="next">
        {STORY.nextIdea}
      </p>
    </div>
  );
}
