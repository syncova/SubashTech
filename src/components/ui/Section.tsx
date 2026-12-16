import type { ReactNode } from 'react';
import { Container } from './Container';
import { cn } from '@/utils/cn';
import { Reveal } from '@/components/Reveal';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  width?: 'default' | 'wide' | 'narrow';
  /** Draws a fading hairline above the section. */
  divider?: boolean;
}

/** Page section with a scroll-margin that clears the sticky header. */
export function Section({
  id,
  children,
  className,
  width = 'default',
  divider = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn('relative scroll-mt-20 py-16 sm:py-20 lg:py-24', className)}
      aria-labelledby={`${id}-heading`}
    >
      {/* The hairline sits on the section boundary itself, outside the padding,
          so it reads as a divider rather than as content. */}
      {divider ? (
        <Container width={width} className="absolute inset-x-0 top-0">
          <div className="rule-fade" aria-hidden />
        </Container>
      ) : null}

      <Container width={width}>{children}</Container>
    </section>
  );
}

interface SectionHeadingProps {
  id: string;
  /** Two-digit index, e.g. "02". Encodes the section's position in the page. */
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  /** Rendered opposite the heading on wide screens — filters, counts, links. */
  aside?: ReactNode;
}

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  aside,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div
        className={cn(
          'mb-12 sm:mb-16',
          aside ? 'lg:flex lg:items-end lg:justify-between lg:gap-10' : undefined,
          className,
        )}
      >
        <div
          className={cn('flex flex-col gap-3', align === 'center' && 'items-center text-center')}
        >
          <span className="inline-flex items-center gap-2.5 font-mono text-label uppercase text-accent">
            {index ? (
              <span className="tabular-nums" data-tabular>
                {index}
              </span>
            ) : null}
            <span className="h-px w-7 bg-accent-line" aria-hidden />
            {eyebrow}
          </span>

          <h2 id={`${id}-heading`} className="max-w-[20ch] text-h2 text-fg sm:max-w-[24ch]">
            {title}
          </h2>

          {description ? (
            <p
              className={cn(
                'max-w-[62ch] text-[15px] leading-[1.7] text-fg-muted',
                align === 'center' && 'mx-auto',
              )}
            >
              {description}
            </p>
          ) : null}
        </div>

        {aside ? <div className="mt-6 shrink-0 lg:mt-0">{aside}</div> : null}
      </div>
    </Reveal>
  );
}
