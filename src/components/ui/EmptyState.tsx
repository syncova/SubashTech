import type { ReactNode } from 'react';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/types';
import { cn } from '@/utils/cn';

interface EmptyStateProps {
  icon?: IconName;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
  tone?: 'neutral' | 'error';
}

export function EmptyState({
  icon = 'layers',
  title,
  description,
  action,
  className,
  tone = 'neutral',
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-[var(--radius-card)] border border-dashed px-6 py-14 text-center',
        tone === 'error'
          ? 'border-status-amber/40 bg-status-amber/5'
          : 'border-border-strong bg-bg-subtle/40',
        className,
      )}
    >
      <span
        className={cn(
          'flex size-11 items-center justify-center rounded-full border',
          tone === 'error'
            ? 'border-status-amber/30 bg-status-amber/10 text-status-amber'
            : 'border-border-base bg-surface text-fg-subtle',
        )}
      >
        <Icon name={icon} size={20} />
      </span>
      <h3 className="text-base font-semibold text-fg">{title}</h3>
      <p className="max-w-md text-sm leading-relaxed text-fg-muted">{description}</p>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
