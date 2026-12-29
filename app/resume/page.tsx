import { HOME, JOBS, PAGES, PERSON, PROJECTS, SOCIALS, STACK } from '@/content/content';
import { pageMetadata } from '@/lib/seo';
import { hostOf } from '@/lib/url';
import ResumeDownload from '@/components/ui/ResumeDownload';

const C = PAGES.resume;

export const metadata = pageMetadata({ title: C.title, description: C.description, path: '/resume' });

const H = ({ children }: { children: string }) => <h2 className="mb-3 mt-8 border-b border-line-strong pb-1 text-[1.3rem] print:mb-2 print:mt-4 print:text-[16px]">{children}</h2>;
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/** A one-page resume built from content.ts. public/resume.pdf is printed from this page. */
export default function ResumePage() {
  return (
    <div className="container pb-24 pt-10 print:p-0">
      <div className="mx-auto mb-6 flex max-w-[860px] justify-end print:hidden">
        <ResumeDownload label={C.print} />
      </div>
      <article className="panel mx-auto max-w-[860px] p-6 text-[16px] leading-[1.5] md:p-14 print:max-w-none print:border-0 print:p-0 print:text-[12.5px] print:leading-[1.42]">
        <header>
          <h1 className="text-[2.6rem] leading-tight print:text-[32px]">{PERSON.name}</h1>
          <p className="text-[1.2rem] print:text-[16px]">
            {PERSON.role}, {PERSON.location}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-5 text-ink-muted">
            {[PERSON.email, bare(PERSON.website), ...SOCIALS.slice(0, 2).map((s) => bare(s.href))].map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="mt-1 text-ink-muted">{PERSON.status}</p>
        </header>

        <H>{C.experience}</H>
        {JOBS.map((j) => (
          <section key={j.org} className="mb-5 break-inside-avoid print:mb-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-sans text-[1.05rem] tracking-normal print:text-[14px]">
                {j.role}, {j.orgFull}, {j.place}
              </h3>
              <p className="text-ink-muted">
                {j.from} – {j.to}
              </p>
            </div>
            <ul className="mt-1 list-disc pl-5 text-ink-muted">
              {j.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
        ))}

        <H>{C.projects}</H>
        <ul className="space-y-2 print:space-y-1">
          {PROJECTS.map((p) => (
            <li key={p.id} className="break-inside-avoid">
              <strong className="font-semibold">{p.name}</strong>
              {p.url && ` (${hostOf(p.url)})`}: <span className="text-ink-muted">{[p.summary, p.stack.length && `${p.stack.join(', ')}.`].filter(Boolean).join(' ')}</span>
            </li>
          ))}
        </ul>

        <H>{C.skills}</H>
        <dl className="space-y-1">
          {STACK.map((s) => (
            <div key={s.group} className="flex gap-3">
              <dt className="w-24 shrink-0 font-semibold">{s.group}</dt>
              <dd className="text-ink-muted">{s.items.join(', ')}</dd>
            </div>
          ))}
        </dl>

        <H>{C.ventures}</H>
        <ul className="space-y-1">
          {HOME.ventures.items
            .filter((v) => v.url)
            .map((v) => (
              <li key={v.name}>
                <strong className="font-semibold">{v.name}</strong>, {v.role}. <span className="text-ink-muted">{v.text}</span>
              </li>
            ))}
        </ul>

        <H>{C.education}</H>
        <p className="break-inside-avoid">
          <strong className="font-semibold">{PERSON.education.course}</strong>, {PERSON.education.school}
        </p>
      </article>
    </div>
  );
}
