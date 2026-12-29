import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HOME, type OfferDemo } from '@/content/content';
import OfferRow from './OfferRow';
import { ART } from '@/components/story/Shop';

const C = HOME.offers;
const D = C.demos;
const tag = 'rounded-md px-2 py-0.5 text-[14px] font-medium';
const face = 'rounded-control border border-line bg-surface';

/** Small pictures of each offer in use. Decorative: the text beside them says the same thing. */
const DEMOS: Record<OfferDemo, React.ReactNode> = {
  app: (
    <div className={`${face} w-full max-w-[340px] p-4`}>
      <p className="font-semibold">{D.app.title}</p>
      <ul className="mt-2">
        {D.app.rows.map(([time, job, state], i) => (
          <li key={time} className={`${i === 2 ? 'demo-3 ' : ''}flex items-center gap-3 border-t border-line py-2.5`}>
            <span className="w-12 tabular-nums text-ink-muted">{time}</span>
            <span className="flex-1">{job}</span>
            <span className="demo-swap justify-items-end">
              <span className={`${tag} ${['demo-after bg-slate-4 text-white', 'bg-slate-2', 'bg-slate-1'][i]}`}>{state}</span>
              {i === 0 && <span className={`${tag} demo-before bg-slate-2`}>{D.app.before}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  ),
  ai: (
    <div className="w-full max-w-[340px] space-y-3">
      <p className={`${face} demo-1 ml-auto w-fit px-4 py-2.5`}>{D.ai.question}</p>
      <div className="demo-swap justify-items-start">
        <div className="demo-2 w-fit max-w-[92%] rounded-control bg-ink px-4 py-3 text-white">
          <p>{D.ai.answer}</p>
          <p className="demo-3 mt-1 text-[14px] text-slate-2">{D.ai.source}</p>
        </div>
        <div className="demo-dots flex w-fit gap-1.5 self-start rounded-control bg-ink px-4 py-4">
          {[0, 1, 2].map((i) => (
            <i key={i} className="h-2 w-2 rounded-full bg-white" />
          ))}
        </div>
      </div>
    </div>
  ),
  automation: (
    <ol className="w-full max-w-[300px]">
      {D.automation.steps.map((s, i) => (
        <li key={s}>
          {i > 0 && <span className={`demo-line-${i} ml-7 block h-5 w-0.5 bg-slate-3`} />}
          <span className={`${face} demo-${i + 1} flex items-center gap-3 px-4 py-2.5`}>
            <span className="h-2.5 w-2.5 rounded-sm bg-slate-4" /> {s}
          </span>
        </li>
      ))}
    </ol>
  ),
  store: (
    <div className={`${face} relative flex w-full max-w-[340px] overflow-hidden`}>
      <div className="grid w-[42%] place-items-center bg-slate-2">
        <svg viewBox="0 0 160 160" className="w-full">
          {ART.stool}
        </svg>
      </div>
      <div className="flex-1 p-4">
        <p className="demo-swap justify-items-end text-[14px] text-ink-muted">
          <span className="demo-after">{D.store.cart}</span>
          <span className="demo-before">{D.store.cartBefore}</span>
        </p>
        <p className="mt-2 font-semibold leading-snug">{D.store.product}</p>
        <p className="text-ink-muted">{D.store.price}</p>
        <p className="demo-press mt-3 rounded-md bg-ink py-1.5 text-center text-[15px] font-semibold text-white">{D.store.button}</p>
      </div>
      <svg viewBox="0 0 160 160" className="demo-fly absolute left-[8%] top-[24%] w-[26%] [--to-cart:190px,-62px]">
        {ART.stool}
      </svg>
    </div>
  ),
};

export default function Offers() {
  return (
    <section id={C.id} className="section border-t border-line bg-surface" aria-labelledby="offers-title">
      <div className="container">
        <h2 id="offers-title" className="h2">
          {C.title}
        </h2>
        <ul className="mt-12 md:mt-16">
          {C.items.map((o) => (
            <OfferRow key={o.demo} className="grid items-center gap-7 border-t border-line py-9 md:grid-cols-[minmax(0,1fr)_minmax(0,460px)] md:gap-14 md:py-12">
              <div>
                <h3 className="text-[1.6rem] leading-tight md:text-[2rem]">{o.name}</h3>
                <p className="mt-3 max-w-[52ch] text-ink-muted">{o.text}</p>
                <Link href={o.link.href} className="link mt-3 inline-flex items-center gap-1.5 py-2 font-semibold">
                  {o.link.label} <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
              <div aria-hidden="true" className="offer-demo grid min-h-[236px] place-items-center rounded-panel bg-canvas p-5 text-[16px] leading-snug">
                {DEMOS[o.demo]}
              </div>
            </OfferRow>
          ))}
        </ul>
      </div>
    </section>
  );
}
