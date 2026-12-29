import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { HOME, getProject, type Project } from '@/content/content';
import InView from '@/components/ui/InView';
import { hostOf } from '@/lib/url';

const C = HOME.work;
const L = C.labels;

function Row({ p }: { p: Project }) {
  return (
    <article className="border-t border-line-strong py-12 md:py-20">
      <h3 className="text-[1.35rem]">{p.name}</h3>
      <p className="mt-3 max-w-[22ch] font-display text-[1.75rem] font-medium leading-[1.15] tracking-[-0.025em] sm:max-w-3xl md:text-[2.6rem]">
        <span className="sr-only">{L.problem}: </span>
        {p.problem}
      </p>
      <InView className="work-open mt-8 grid gap-8 md:mt-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
        {p.image && (
          <div className="work-shot overflow-hidden rounded-panel border border-line-strong bg-surface">
            <Image src={p.image} alt={p.imageAlt ?? p.name} width={1440} height={900} sizes="(min-width: 1240px) 790px, (min-width: 1024px) 65vw, 92vw" className="h-auto w-full" />
          </div>
        )}
        <dl className="work-facts grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
          <div className="sm:col-span-2 lg:col-span-1">
            <dt className="label">{L.built}</dt>
            <dd className="mt-1 text-[1.15rem] font-medium leading-snug">{p.built}</dd>
          </div>
          <div>
            <dt className="label">{L.role}</dt>
            <dd className="mt-1">{p.role ?? <span className="placeholder">{L.roleMissing}</span>}</dd>
          </div>
          <div>
            <dt className="label">{L.stack}</dt>
            <dd className="mt-1">{p.stack.join(', ')}</dd>
          </div>
          {p.url && (
            <div>
              <dt className="sr-only">{L.visit}</dt>
              <dd>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 py-2 font-semibold">
                  {hostOf(p.url)} <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only">{L.newTab}</span>
                </a>
              </dd>
            </div>
          )}
        </dl>
      </InView>
    </article>
  );
}

export default function Work() {
  const pick = (ids: string[]) => ids.map(getProject).filter((p) => !!p);
  return (
    <section id={C.id} className="section" aria-labelledby="work-title">
      <div className="container">
        <h2 id="work-title" className="h2">
          {C.title}
        </h2>
        <p className="lead mt-4">{C.text}</p>
        <div className="mt-12 md:mt-16">
          {pick(C.featured).map((p) => (
            <Row key={p.id} p={p} />
          ))}
        </div>
        <div className="border-t border-line-strong pt-10">
          <h3 className="text-[1.35rem]">{L.also}</h3>
          <ul className="mt-4 space-y-3">
            {pick(C.also).map((p) => (
              <li key={p.id}>
                <span className="font-semibold">{p.name}</span>
                <span className="text-ink-muted">: {p.summary}</span>{' '}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="link whitespace-nowrap">
                    {hostOf(p.url)}
                    <span className="sr-only"> {L.newTab}</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
