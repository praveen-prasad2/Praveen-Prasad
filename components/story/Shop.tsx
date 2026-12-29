import { STORY } from '@/content/content';

const S = STORY.shop;

/** Simple product drawings for the example shop. */
export const ART: Record<string, React.ReactNode> = {
  lamp: (
    <>
      <path d="M60 26h40l15 42H45z" fill="#3B4A5C" />
      <path d="M80 68v62" stroke="#11161D" strokeWidth="4" />
      <path d="M56 132h48" stroke="#11161D" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  stool: (
    <>
      <rect x="42" y="42" width="76" height="14" rx="5" fill="#3B4A5C" />
      <path d="M54 56l-9 72M106 56l9 72M50 96h60" stroke="#11161D" strokeWidth="5" strokeLinecap="round" fill="none" />
    </>
  ),
  kettle: (
    <>
      <path d="M52 66h56l9 58a10 10 0 0 1-10 10H53a10 10 0 0 1-10-10z" fill="#3B4A5C" />
      <path d="M58 60c0-34 44-34 44 0" stroke="#11161D" strokeWidth="5" fill="none" />
      <path d="M114 82l22-12" stroke="#11161D" strokeWidth="7" strokeLinecap="round" />
      <circle cx="80" cy="60" r="5" fill="#11161D" />
    </>
  ),
};

/** The finished catalogue screen. Always decorative: the surrounding figure carries the description. */
export function Shop({ live, draftFirst }: { live?: boolean; draftFirst?: boolean }) {
  return (
    <div className="shop">
      <div className="shop-head">
        <span className="shop-name">
          {S.name} <span className="shop-status">
            {live ? S.live : S.draft}
            {draftFirst && <span className="shop-draft">{S.draft}</span>}
          </span>
        </span>
        <span className="shop-link">
          <span>{S.path}</span>
          <b>{S.copy}</b>
        </span>
      </div>
      <div className="shop-import">
        <svg viewBox="0 0 20 24" fill="none" strokeWidth="1.8">
          <path d="M2 2h10l6 6v14H2zM12 2v6h6M6 13h8M6 17h8" />
        </svg>
        {S.imported}
      </div>
      <div className="shop-grid">
        {S.products.map((p) => (
          <div key={p.name} className="shop-card">
            <div className="shop-pic">
              <svg viewBox="0 0 160 160">{ART[p.art]}</svg>
            </div>
            <div className="shop-text">
              {p.name}
              <span>{p.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The same screen as a sketch: identical boxes, no detail. */
export function Wireframe() {
  return (
    <div className="shop wire">
      <div className="shop-head">
        <i style={{ width: '22%', height: 11 }} />
        <span className="shop-link" style={{ width: '39%' }}>
          <i style={{ width: '30%' }} />
        </span>
      </div>
      <div className="shop-import">
        <i style={{ width: '38%' }} />
      </div>
      <div className="shop-grid">
        {S.products.map((p) => (
          <div key={p.name} className="shop-card">
            <div className="shop-pic">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" stroke="#11161D" strokeWidth="1.5">
                <path d="M0 0 100 100M100 0 0 100" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div className="shop-text">
              <i />
              <i />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
