import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { Container } from '@/components/ui';
import { projects } from '@/data/projects';

/** Standalone index of every project, for direct linking and sharing. */
export function ProjectsPage() {
  return (
    <>
      <Seo
        title="Projects"
        description="Engineering case studies: native mobile security, agentic AI, digital banking QR scanning, delivery tooling and data pipelines."
        path="/projects"
      />

      <Container width="wide">
        <div className="py-12 sm:py-16">
          <header className="mb-12 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Projects
            </span>
            <h1 className="mt-3 text-h2 text-fg">Case studies</h1>
            <p className="mt-3 text-base leading-relaxed text-fg-muted">
              Every project below states its real delivery status. Completed work is marked
              completed; prototypes and in-development work say so.
            </p>
          </header>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={Math.min(index * 0.05, 0.25)} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}

export default ProjectsPage;
