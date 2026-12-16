import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { ButtonLink, Card, Container, EmptyState, StatusPill, TechChip } from '@/components/ui';
import { getProjectBySlug, projects } from '@/data/projects';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <NotFoundPage resource="project" />;
  }

  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <>
      <Seo
        title={project.title}
        description={project.summary.slice(0, 180)}
        path={`/projects/${project.slug}`}
        type="article"
      />

      <article className="py-12 sm:py-16">
        <Container>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowLeft size={15} aria-hidden />
            All projects
          </Link>

          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-lg border border-border-base bg-bg-subtle text-accent">
                <Icon name={project.icon} size={20} />
              </span>
              <StatusPill status={project.status} />
              <span className="font-mono text-xs text-fg-subtle">{project.context}</span>
            </div>

            <h1 className="mt-5 text-h2 text-fg">{project.title}</h1>
            <p className="mt-3 text-lg leading-relaxed text-fg-muted">{project.tagline}</p>

            {project.statusNote ? (
              <p className="mt-5 rounded-lg border-l-2 border-l-status-amber/60 bg-status-amber/5 px-4 py-3 text-sm text-fg-muted">
                <span className="font-medium text-fg">Status: </span>
                {project.statusNote}
              </p>
            ) : null}

            <ul className="mt-6 flex flex-wrap gap-1.5">
              {project.technologies.map((technology) => (
                <li key={technology}>
                  <TechChip>{technology}</TechChip>
                </li>
              ))}
            </ul>

            {project.links && project.links.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <ButtonLink key={link.href} href={link.href} external variant="outline" size="sm">
                    {link.label}
                    <ExternalLink size={13} aria-hidden />
                  </ButtonLink>
                ))}
              </div>
            ) : null}
          </header>

          <div className="my-10 rule-fade" />

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-14">
            <div className="flex flex-col gap-10">
              <Reveal>
                <section aria-labelledby="overview-heading">
                  <h2 id="overview-heading" className="text-xl font-semibold text-fg">
                    Overview
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.75] text-fg-muted">{project.summary}</p>
                </section>
              </Reveal>

              {project.caseStudy?.map((section, index) => (
                <Reveal key={section.heading} delay={Math.min(index * 0.04, 0.2)}>
                  <section aria-labelledby={`case-${index}`}>
                    <h2 id={`case-${index}`} className="text-xl font-semibold text-fg">
                      {section.heading}
                    </h2>
                    <div className="mt-3 flex flex-col gap-4">
                      {section.body.map((paragraph) => (
                        <p
                          key={paragraph.slice(0, 32)}
                          className="text-[15px] leading-[1.75] text-fg-muted"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    {section.bullets ? (
                      <ul className="mt-4 flex flex-col gap-2">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet.slice(0, 32)}
                            className="flex gap-2.5 text-[15px] leading-relaxed text-fg-muted"
                          >
                            <span
                              className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-accent/60"
                              aria-hidden
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                </Reveal>
              ))}
            </div>

            <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
              <Card className="p-5">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-fg-subtle">
                  Capabilities
                </h2>
                <ul className="mt-4 flex flex-col gap-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm text-fg-muted">
                      <span
                        className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-status-teal"
                        aria-hidden
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>

              {project.architecture ? (
                <div>
                  <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-fg-subtle">
                    Architecture
                  </h2>
                  <ArchitectureDiagram
                    layers={project.architecture}
                    caption="Each layer depends only on the one beneath it."
                  />
                </div>
              ) : null}
            </aside>
          </div>

          {related.length > 0 ? (
            <section aria-labelledby="related-heading" className="mt-16">
              <div className="mb-6 rule-fade" />
              <h2 id="related-heading" className="text-xl font-semibold text-fg">
                Other work
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Card interactive className="h-full p-4">
                      <StatusPill status={item.status} />
                      <h3 className="mt-3 text-sm font-semibold text-fg">
                        <Link
                          to={`/projects/${item.slug}`}
                          className="before:absolute before:inset-0 before:content-['']"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">{item.tagline}</p>
                    </Card>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            <EmptyState
              className="mt-16"
              title="No other projects listed"
              description="More case studies are added as work reaches a describable state."
            />
          )}
        </Container>
      </article>
    </>
  );
}

export default ProjectDetailPage;
