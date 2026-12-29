import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CLUSTERS, COPY, NODES, PERSON, TYPE_LABELS, type ClusterId, type NetworkNode } from '@/data/network';
import { EXPERIENCE_NODES, PROJECT_NODES, VENTURE_NODES, skillsOf } from '@/lib/graph';
import ProjectShot from './ProjectShot';

/**
 * Classic view: the whole network as a clean, fast, readable page — About, Experience, Projects,
 * Skills and Ventures. Server-rendered, so it is what search engines and screen readers get, and it
 * sits under the hero in both views.
 */

const C = COPY.classic;

function SectionHead({ label, title, lead, id }: { label: string; title: string; lead?: string; id: string }) {
  return (
    <div className="mb-12 grid gap-4 md:mb-16 md:grid-cols-[220px_1fr]">
      <p className="label pt-2">{label}</p>
      <div>
        <h2 id={id} className="max-w-3xl text-4xl leading-[1.02] md:text-6xl">
          {title}
        </h2>
        {lead && <p className="lead mt-5 max-w-2xl">{lead}</p>}
      </div>
    </div>
  );
}

function SkillChips({ nodes }: { nodes: NetworkNode[] }) {
  if (!nodes.length) return null;
  return (
    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={COPY.labels.stack}>
      {nodes.map((n) => (
        <li key={n.id} className="chip">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: CLUSTERS[n.cluster].color }} />
          {n.label}
        </li>
      ))}
    </ul>
  );
}

function About() {
  return (
    <section id={C.about.id} className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHead id="about-title" label={C.about.label} title={C.about.title} />
        <div className="grid gap-10 md:grid-cols-[220px_1fr]">
          <div />
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink-muted">
            {C.about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="flex items-start gap-3 pt-2 text-[15px] text-ink">
              <span aria-hidden="true" className="slow-pulse mt-1.5 h-2 w-2 shrink-0 rounded-full bg-be" />
              {PERSON.status}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const items = [...EXPERIENCE_NODES].reverse();
  return (
    <section id={C.experience.id} className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHead id="experience-title" label={C.experience.label} title={C.experience.title} />
        <ol className="relative grid gap-6 md:ml-[244px]">
          {items.map((n) => (
            <li key={n.id} className="panel grid gap-4 p-6 md:grid-cols-[200px_1fr] md:p-8">
              <div>
                <p className="label">{n.year ?? n.place}</p>
                {n.year && <p className="mt-1 text-sm text-ink-faint">{n.place}</p>}
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl">
                  {n.role} <span className="text-ink-faint">· {n.org}</span>
                </h3>
                <ul className="mt-4 space-y-2">
                  {n.details?.map((d) => (
                    <li key={d} className="flex gap-3 text-ink-muted">
                      <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink-faint" />
                      {d}
                    </li>
                  ))}
                </ul>
                <SkillChips nodes={skillsOf(n.id)} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id={C.work.id} className="section" aria-labelledby="work-title">
      <div className="container">
        <SectionHead id="work-title" label={C.work.label} title={C.work.title} lead={C.work.lead} />
        <ul className="grid gap-5 md:grid-cols-2">
          {PROJECT_NODES.map((p) => (
            <li key={p.id} className="panel group flex flex-col p-5 transition-colors hover:border-line-strong md:p-6">
              <ProjectShot node={p} sizes="(min-width: 768px) 600px, 100vw" />
              <p className="label mt-6">{p.category}</p>
              <h3 className="mt-2 text-3xl">
                <Link href={`/projects/${p.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                  {p.label}
                </Link>
              </h3>
              <p className="mt-3 leading-relaxed text-ink-muted">{p.description}</p>
              <SkillChips nodes={skillsOf(p.id)} />
              <div className="relative z-10 mt-auto flex items-center gap-5 pt-6 text-sm">
                <Link href={`/projects/${p.id}`} className="inline-flex items-center gap-1.5 text-ink">
                  {C.work.open} <ArrowRight size={15} aria-hidden="true" />
                </Link>
                {p.links?.live && (
                  <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ink-muted hover:text-ink">
                    {COPY.panel.live} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Skills() {
  const clusters: ClusterId[] = ['frontend', 'backend', 'ai'];
  return (
    <section id={C.skills.id} className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead id="skills-title" label={C.skills.label} title={C.skills.title} lead={C.skills.lead} />
        <div className="grid gap-5 md:ml-[244px] md:grid-cols-3">
          {clusters.map((c) => (
            <div key={c} className="panel p-6">
              <h3 className="flex items-center gap-2.5 text-xl">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: CLUSTERS[c].color, boxShadow: `0 0 12px ${CLUSTERS[c].color}` }} />
                {CLUSTERS[c].label}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {NODES.filter((n) => n.cluster === c && (n.type === 'skill' || n.type === 'learning')).map((n) => (
                  <li key={n.id} className="chip !text-ink" style={n.status ? { borderStyle: 'dashed', borderColor: CLUSTERS[c].color } : undefined}>
                    {n.label}
                    {n.status && <span className="text-ai">· {TYPE_LABELS[n.type]}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ventures() {
  return (
    <section id={C.ventures.id} className="section" aria-labelledby="ventures-title">
      <div className="container">
        <SectionHead id="ventures-title" label={C.ventures.label} title={C.ventures.title} />
        <ul className="grid gap-5 md:ml-[244px] md:grid-cols-3">
          {VENTURE_NODES.map((v) => (
            <li key={v.id} className="panel p-6" style={v.status ? { borderStyle: 'dashed', borderColor: '#3b3355' } : undefined}>
              <p className="label" style={{ color: CLUSTERS.founder.color }}>
                {v.status ? COPY.panel.comingSoon : v.role}
              </p>
              <h3 className="mt-3 text-2xl">{v.label}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{v.description}</p>
              {v.links?.live && (
                <a href={v.links.live} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm text-ink link-underline">
                  {v.links.live.replace(/^https?:\/\/(www\.)?/, '')} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function ClassicView() {
  return (
    <div className="relative z-10">
      <About />
      <Experience />
      <Work />
      <Skills />
      <Ventures />
    </div>
  );
}
