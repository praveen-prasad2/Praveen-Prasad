import { STORY } from '@/content/content';
import { Shop, Wireframe } from './Shop';
import './hero.css';

const TAIL = 'M0 0H62V1C44 1 22 23 9 41 5 47 0 45 0 38Z';

/** The message as it wraps in the bubble, typed two letters at a time to keep the animation light. Marked words fly to the part of the screen they become. */
const { before, words, after } = STORY.message;
const LINES: { text: string; word?: number }[][] = [
  [{ text: before }, { text: words[0], word: 0 }],
  [{ text: words[1], word: 1 }, { text: ' ' }, { text: words[2], word: 2 }],
  [{ text: after.trim() }],
];

/**
 * The hero picture: the message types itself, then becomes the live catalogue (hero.css, 3.7 seconds, once).
 * What is rendered is the finished product; the intro is layered on top and ends invisible. So with reduced
 * motion, or if the animation never runs, the visitor simply sees the product. No script is involved.
 */
export default function HeroBubble() {
  let n = 0;
  return (
    <div className="bubble bubble-panel is-live hero-bubble">
      <span className="bubble-sheet" />
      <svg className="bubble-tail" viewBox="0 0 62 46">
        <path d={TAIL} />
      </svg>
      <span className="bubble-sheet hero-idea hero-sheet" />
      <svg className="bubble-tail hero-idea hero-tail" viewBox="0 0 62 46">
        <path d={TAIL} />
      </svg>
      <div className="bubble-content">
        <div className="panel-face hero-wire">
          <Wireframe />
        </div>
        <div className="panel-face hero-ui">
          <Shop live draftFirst />
        </div>
        <div className="hero-message">
          {LINES.map((line, l) => (
            <div key={l}>
              {line.map((part) => (
                <span key={part.text} className={part.word === undefined ? 'hero-rest' : `hero-word hero-word-${part.word}`}>
                  {(part.text.match(/..?/g) ?? []).map((c, i) => (
                    <span key={i} className="hero-char" style={{ '--n': n++ } as React.CSSProperties}>
                      {c}
                    </span>
                  ))}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
