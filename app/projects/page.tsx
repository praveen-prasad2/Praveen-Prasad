import { PAGES, PROJECTS } from '@/content/content';
import { pageMetadata } from '@/lib/seo';
import { CtaBand, PageHero, ProjectCard } from '@/components/ui/Page';

const C = PAGES.projects;

export const metadata = pageMetadata({ title: C.title, description: C.description, path: '/projects' });

export default function ProjectsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: C.h1, href: '/projects' }]} title={C.h1} lead={C.lead} />
      <section className="container pb-24" aria-label={C.h1}>
        <ul className="grid gap-x-10 gap-y-14 md:grid-cols-2">
          {PROJECTS.filter((p) => p.image).map((p) => (
            <ProjectCard heading="h2" key={p.id} project={p} />
          ))}
        </ul>
        <ul className="mt-16 grid gap-10 border-t border-line-strong pt-10 md:grid-cols-3">
          {PROJECTS.filter((p) => !p.image).map((p) => (
            <ProjectCard heading="h2" key={p.id} project={p} />
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
