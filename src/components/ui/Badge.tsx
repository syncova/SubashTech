import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type Tone = 'neutral' | 'accent' | 'teal' | 'amber' | 'violet';

const tones: Record<Tone, string> = {
  neutral: 'border-border-base bg-bg-subtle text-fg-muted',
  accent: 'border-accent-line bg-accent-soft text-accent',
  teal: 'border-status-teal/30 bg-status-teal/10 text-status-teal',
  amber: 'border-status-amber/30 bg-status-amber/10 text-status-amber',
  violet: 'border-status-violet/30 bg-status-violet/10 text-status-violet',
};

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  title?: string;
}

export function Badge({ children, tone = 'neutral', className, title }: BadgeProps) {
  return (
    <span
      title={title}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Monospace technology chip used on project and experience cards. */
export function TechChip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded border border-border-base bg-bg-subtle px-1.5 py-1',
        'font-mono text-[10.5px] leading-none text-fg-muted',
        'transition-colors duration-200 hover:border-border-strong hover:text-fg',
        className,
      )}
    >
      {children}
    </span>
  );
}
