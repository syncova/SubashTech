import { projectStatusMeta } from '@/data/projects';
import type { ProjectStatus } from '@/types';
import { cn } from '@/utils/cn';

const dotTone: Record<ProjectStatus, string> = {
  completed: 'bg-status-teal',
  'in-progress': 'bg-status-amber',
  planned: 'bg-accent',
  learning: 'bg-status-violet',
};

const textTone: Record<ProjectStatus, string> = {
  completed: 'text-status-teal border-status-teal/30 bg-status-teal/10',
  'in-progress': 'text-status-amber border-status-amber/30 bg-status-amber/10',
  planned: 'text-accent border-accent/30 bg-accent-soft',
  learning: 'text-status-violet border-status-violet/30 bg-status-violet/10',
};

/**
 * Project status indicator. The label always states the real state, so a
 * reader never has to guess whether something has shipped.
 */
export function StatusPill({ status, className }: { status: ProjectStatus; className?: string }) {
  const meta = projectStatusMeta[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium',
        textTone[status],
        className,
      )}
    >
      <span className={cn('size-1.5 rounded-full', dotTone[status])} aria-hidden />
      {meta.label}
    </span>
  );
}
