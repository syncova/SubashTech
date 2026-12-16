import { useMemo, useState } from 'react';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/Reveal';
import { EmptyState, Section, SectionHeading } from '@/components/ui';
import { projectStatusMeta, projects } from '@/data/projects';
import type { ProjectStatus } from '@/types';
import { cn } from '@/utils/cn';

type Filter = ProjectStatus | 'all';

const filterOrder: readonly Filter[] = ['all', 'completed', 'in-progress'];

/** The flagship goes in the lead slot; the rest fill the grid beneath it. */
const LEAD_SLUG = 'native-mobile-security-framework';

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all');

  const counts = useMemo(() => {
    const result = new Map<ProjectStatus, number>();
    for (const project of projects) {
      result.set(project.status, (result.get(project.status) ?? 0) + 1);
    }
    return result;
  }, []);

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.status === filter)),
    [filter],
  );

  const lead = filter === 'all' ? visible.find((project) => project.slug === LEAD_SLUG) : undefined;
  const rest = lead ? visible.filter((project) => project.slug !== lead.slug) : visible;

  return (
    <Section id="projects" width="wide">
      <SectionHeading
        id="projects"
        index="05"
        eyebrow="Selected Work"
        title="Selected engineering work"
        description="Each project links to a case study covering the problem, the approach and the architecture. Delivery status is stated on every entry: completed work is marked completed, and work still in development says so."
        aside={
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter projects by status"
          >
            {filterOrder.map((value) => {
              const active = filter === value;
              const label = value === 'all' ? 'All' : projectStatusMeta[value].label;
              const count = value === 'all' ? projects.length : (counts.get(value) ?? 0);

              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  aria-pressed={active}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-[13px] font-medium transition-colors duration-200',
                    active
                      ? 'border-accent-line bg-accent-soft text-accent'
                      : 'border-border-base bg-surface text-fg-muted hover:border-border-strong hover:text-fg',
                  )}
                >
                  {label}
                  <span className="font-mono text-[10px] tabular-nums opacity-60" data-tabular>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        }
      />

      {visible.length === 0 ? (
        <EmptyState
          icon="layers"
          title="Nothing in this category yet"
          description="No projects currently carry this status. Try another filter."
        />
      ) : (
        <div className="flex flex-col gap-4">
          {lead ? (
            <Reveal>
              <ProjectCard project={lead} featured />
            </Reveal>
          ) : null}

          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {rest.map((project, index) => (
              <Reveal
                key={project.slug}
                as="li"
                delay={Math.min(index * 0.05, 0.2)}
                className="h-full"
              >
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
