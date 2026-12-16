import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

/**
 * Card surfaces.
 *
 * Three distinct treatments rather than one rounded rectangle reused
 * everywhere, so the page has a visual hierarchy:
 *   surface — the default panel, with a lit top edge
 *   quiet   — recedes; for supporting information
 *   feature — the emphasised card, with an accent rail on its leading edge
 */
type Tone = 'surface' | 'quiet' | 'feature';

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Adds hover lift. Use only when the whole card is a link. */
  interactive?: boolean;
  tone?: Tone;
  as?: 'div' | 'article' | 'li' | 'section';
}

const tones: Record<Tone, string> = {
  surface: 'border-border-base bg-surface shadow-card panel-edge',
  quiet: 'border-border-base bg-bg-subtle/40',
  feature: 'border-border-strong bg-surface shadow-lift panel-edge rail-accent',
};

export function Card({
  children,
  className,
  interactive = false,
  tone = 'surface',
  as: Tag = 'div',
}: CardProps) {
  return (
    <Tag
      className={cn(
        'relative rounded-[var(--radius-card)] border',
        'transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-expo)]',
        tones[tone],
        interactive && 'hover:-translate-y-0.5 hover:border-accent-line hover:shadow-lift',
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('p-5 sm:p-6', className)}>{children}</div>;
}

export function CardBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('px-5 pb-5 sm:px-6 sm:pb-6', className)}>{children}</div>;
}

export function CardFooter({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('border-t border-border-base px-5 py-4 sm:px-6', className)}>{children}</div>
  );
}
