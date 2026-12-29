import { CLUSTERS, COPY, NODES, PERSON, type ClusterId } from '@/data/network';
import { EXPERIENCE_NODES, PROJECT_NODES, VENTURE_NODES, skillsOf } from '@/lib/graph';
import { pageMetadata } from '@/lib/seo';
import PrintButton from '@/components/ui/PrintButton';

const C = COPY.pages.resume;

export const metadata = pageMetadata({ title: C.title, description: C.description, path: '/resume' });

/** A one-page résumé built from data/network.ts. "Save as PDF" prints it on white paper. */
export default function ResumePage() {
  const jobs = EXPERIENCE_NODES.filter((n) => n.year).reverse();
  const school = EXPERIENCE_NODES.find((n) => !n.year);
  const clusters: ClusterId[] = ['frontend', 'backend', 'ai'];
  const H = ({ children }: { children: string }) => <h2 className="mb-3 mt-8 border-b border-stone-300 pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-stone-500">{children}</h2>;

  return (
    <div className="container pb-24 pt-28 print:p-0">
      <div className="mb-6 flex justify-end print:hidden">
        <PrintButton label={C.print} />
      </div>
      <article className="mx-auto max-w-[820px] rounded-panel bg-[#FAFAF9] p-8 text-stone-900 md:p-14 print:max-w-none print:rounded-none print:p-0">
        <header>
          <h1 className="text-5xl tracking-tight text-stone-950">{PERSON.name}</h1>
          <p className="mt-2 text-lg text-stone-700">
            {PERSON.role} · {PERSON.location}
          </p>
          <p className="mt-3 text-sm text-stone-600">
            {PERSON.email} · {PERSON.links.website.replace('https://www.', '')} · {PERSON.links.linkedin.replace('https://www.', '')} · {PERSON.links.github.replace('https://', '')}
          </p>
          <p className="mt-2 text-sm text-stone-600">{PERSON.status}</p>
        </header>

        <H>{C.experience}</H>
        {jobs.map((j) => (
          <section key={j.id} className="mb-5 break-inside-avoid">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-sans text-[17px] font-semibold tracking-normal">
                {j.role}, {j.org} — {j.place}
              </h3>
              <p className="font-mono text-xs text-stone-500">{j.year}</p>
            </div>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14px] leading-snug text-stone-700">
              {j.details?.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </section>
        ))}

        <H>{C.projects}</H>
        <ul className="space-y-2.5 text-[14px] leading-snug">
          {PROJECT_NODES.map((p) => (
            <li key={p.id} className="break-inside-avoid">
              <span className="font-semibold">{p.label}</span>
              {p.links?.live && <span className="text-stone-500"> ({p.links.live.replace(/^https?:\/\/(www\.)?/, '')})</span>} — <span className="text-stone-700">{p.description}</span>
              {skillsOf(p.id).length > 0 && <span className="text-stone-500"> {skillsOf(p.id).map((s) => s.label).join(', ')}.</span>}
            </li>
          ))}
        </ul>

        <H>{C.skills}</H>
        <dl className="grid gap-1.5 text-[14px]">
          {clusters.map((c) => (
            <div key={c} className="flex gap-3">
              <dt className="w-24 shrink-0 font-semibold">{CLUSTERS[c].label}</dt>
              <dd className="text-stone-700">
                {NODES.filter((n) => n.cluster === c && (n.type === 'skill' || n.type === 'learning'))
                  .map((n) => (n.status ? `${n.label} (learning)` : n.label))
                  .join(', ')}
              </dd>
            </div>
          ))}
        </dl>

        <H>{C.ventures}</H>
        <ul className="space-y-1 text-[14px]">
          {VENTURE_NODES.filter((v) => !v.status).map((v) => (
            <li key={v.id}>
              <span className="font-semibold">{v.label}</span> — {v.role}. <span className="text-stone-700">{v.description}</span>
            </li>
          ))}
        </ul>

        {school && (
          <>
            <H>{C.education}</H>
            <p className="text-[14px]">
              <span className="font-semibold">{school.role}</span> — {school.org}, {school.place}
            </p>
          </>
        )}
      </article>
    </div>
  );
}
