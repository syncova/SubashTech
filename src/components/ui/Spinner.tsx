import { cn } from '@/utils/cn';

export function Spinner({ className, label = 'Loading' }: { className?: string; label?: string }) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={cn('inline-flex items-center gap-2', className)}
    >
      <span
        className="size-4 animate-spin rounded-full border-2 border-border-strong border-t-accent"
        aria-hidden
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** Skeleton block for loading states that have a known shape. */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-md bg-bg-subtle', className)} aria-hidden />;
}
