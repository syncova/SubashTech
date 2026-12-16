import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Icon } from '@/components/Icon';
import { Card, StatusPill, TechChip } from '@/components/ui';
import type { Project } from '@/types';
import { cn } from '@/utils/cn';

interface ProjectCardProps {
  project: Project;
  /**
   * The lead card: wider, carries the full summary and its architecture
   * layers. Used for the flagship project so the grid is not uniform.
   */
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const chipLimit = featured ? 9 : 5;
  const visibleTech = project.technologies.slice(0, chipLimit);
  const overflow = project.technologies.length - visibleTech.length;

  return (
    <Card
      as="article"
      interactive
      tone={featured ? 'feature' : 'surface'}
      className={cn('group flex h-full flex-col', featured && 'lg:flex-row')}
    >
      <div className={cn('flex flex-1 flex-col p-5 sm:p-6', featured && 'sm:p-7 lg:pl-8')}>
        <div className="flex items-start justify-between gap-3">
          <span
            className={cn(
              'inline-flex items-center justify-center rounded-lg border border-border-base bg-bg-subtle text-accent transition-colors duration-300 group-hover:border-accent-line group-hover:bg-accent-soft',
              featured ? 'size-11' : 'size-10',
            )}
          >
            <Icon name={project.icon} size={featured ? 20 : 18} />
          </span>
          <StatusPill status={project.status} />
        </div>

        <h3
          className={cn(
            'mt-4 font-semibold text-fg',
            featured ? 'text-xl sm:text-2xl' : 'text-[17px]',
          )}
        >
          <Link
            to={`/projects/${project.slug}`}
            className="before:absolute before:inset-0 before:content-['']"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-1.5 font-mono text-[11px] text-fg-subtle">{project.context}</p>

        <p
          className={cn(
            'mt-3.5 flex-1 leading-relaxed text-fg-muted',
            featured ? 'text-[15px]' : 'text-sm',
          )}
        >
          {featured ? project.summary : project.tagline}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {visibleTech.map((technology) => (
            <li key={technology}>
              <TechChip>{technology}</TechChip>
            </li>
          ))}
          {overflow > 0 ? (
            <li>
              <TechChip className="text-fg-subtle">+{overflow}</TechChip>
            </li>
          ) : null}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border-base pt-4">
          <span className="font-mono text-[11px] text-fg-subtle tabular-nums" data-tabular>
            {project.features.length} capabilities
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
            Case study
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </div>
      </div>

      {/* Architecture preview — only on the lead card, and only if it has one. */}
      {featured && project.architecture ? (
        <div className="shrink-0 border-t border-border-base bg-bg-subtle/40 p-5 sm:p-6 lg:w-[19rem] lg:border-l lg:border-t-0 xl:w-[21rem]">
          <p className="font-mono text-label uppercase text-fg-subtle">Layer stack</p>
          <ol className="mt-3.5 flex flex-col gap-1">
            {project.architecture.map((layer, index) => (
              <li key={layer.name} className="flex flex-col">
                <div className="rounded border border-border-base bg-surface px-2.5 py-2">
                  <span className="block truncate font-mono text-[11px] text-fg">{layer.name}</span>
                </div>
                {index < (project.architecture?.length ?? 0) - 1 ? (
                  <span className="ml-3 h-2 w-px bg-border-strong" aria-hidden />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </Card>
  );
}
