import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'bare';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[var(--ease-out-expo)] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2';

const variants: Record<Variant, string> = {
  // The one solid fill on the page. Lifts a pixel on hover, nothing more.
  primary:
    'bg-accent text-accent-fg shadow-raise hover:bg-accent-hover hover:shadow-card active:translate-y-px',
  secondary:
    'border border-border-base bg-surface text-fg shadow-raise hover:border-border-strong hover:bg-surface-hover active:translate-y-px',
  outline:
    'border border-border-strong text-fg hover:border-accent-line hover:bg-accent-soft hover:text-accent',
  ghost: 'text-fg-muted hover:bg-surface-hover hover:text-fg',
  // No box at all: for inline actions that should read as links.
  bare: 'text-fg-muted hover:text-fg',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-[15px]',
};

/** `bare` carries no box, so it takes no height or horizontal padding. */
const bareSizes: Record<Size, string> = {
  sm: 'text-sm',
  md: 'text-sm',
  lg: 'text-[15px]',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;
type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean };

function classesFor(variant: Variant, size: Size, className?: string): string {
  return cn(base, variants[variant], variant === 'bare' ? bareSizes[size] : sizes[size], className);
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className, children, type = 'button', ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} className={classesFor(variant, size, className)} {...rest}>
      {children}
    </button>
  );
});

/** Anchor styled as a button. `external` adds the safe target and rel. */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  href,
  external = false,
  ...rest
}: AnchorProps) {
  const classes = classesFor(variant, size, className);

  if (!external && href.startsWith('/')) {
    return (
      <Link to={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
