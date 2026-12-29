import { COPY } from '@/data/network';
import { PROJECT_NODES } from '@/lib/graph';
import { pageMetadata } from '@/lib/seo';
import { CtaBand, PageHero, ProjectCard } from '@/components/ui/Page';

const C = COPY.pages.projects;

export const metadata = pageMetadata({ title: C.title, description: C.description, path: '/projects' });

export default function ProjectsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: C.h1, href: '/projects' }]} label={COPY.classic.work.label} title={C.h1} lead={C.lead} />
      <section className="container pb-24" aria-label={C.h1}>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECT_NODES.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
