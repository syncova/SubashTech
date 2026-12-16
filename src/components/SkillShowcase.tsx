import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Icon } from '@/components/Icon';
import { disciplines, technologiesFor } from '@/data/disciplines';
import type { Discipline } from '@/data/disciplines';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';

/** Gap between cards. Hovering or focusing the strip halts the rotation. */
const SLIDE_MS = 3000;

function DisciplineCard({ discipline }: { discipline: Discipline }) {
  // Six keeps the chip row to two lines in the hero column.
  const technologies = technologiesFor(discipline, 6);
  const live = discipline.status === 'production';

  return (
    <article
      className={cn(
        'group/card relative overflow-hidden rounded-[var(--radius-panel)]',
        'border border-border-base bg-surface shadow-lift',
        'transition-colors duration-300 ease-[var(--ease-out-expo)] hover:border-accent-line',
      )}
    >
      {/* Accent hairline along the top edge, brightest at the leading corner —
          the card's one piece of colour before any content is read. */}
      <span
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent via-accent-line to-transparent"
        aria-hidden
      />
      {/* Soft wash behind the header, so the title area has depth without a
          second border. Pointer-events off: it sits over the header box. */}
      <span
        className="pointer-events-none absolute -top-16 -left-10 size-56 rounded-full bg-accent-soft blur-3xl"
        aria-hidden
      />

      {/* Identity strip: the discipline's handle, and whether the work is
          shipping or still in progress. */}
      <div className="relative flex items-center gap-3 border-b border-border-base bg-bg-subtle/60 px-4 py-2.5 sm:px-5">
        <span className="truncate font-mono text-[11px] tracking-tight text-fg-subtle">
          {discipline.handle}
        </span>
        <span
          className={cn(
            'ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-[3px]',
            'font-mono text-[10px] leading-none',
            live
              ? 'border-status-teal/35 bg-status-teal/10 text-status-teal'
              : 'border-status-amber/35 bg-status-amber/10 text-status-amber',
          )}
        >
          <span className="relative flex size-1.5" aria-hidden>
            {/* Only in-progress work pulses; shipped work is simply there. */}
            {live ? null : (
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-status-amber opacity-60" />
            )}
            <span
              className={cn(
                'relative inline-flex size-1.5 rounded-full',
                live ? 'bg-status-teal' : 'bg-status-amber',
              )}
            />
          </span>
          {discipline.status}
        </span>
      </div>

      <header className="relative flex items-start gap-3 px-4 pt-5 pb-4 sm:gap-3.5 sm:px-5">
        <span
          className={cn(
            'inline-flex size-11 shrink-0 items-center justify-center rounded-xl',
            'border border-accent-line bg-gradient-to-br from-accent-soft to-transparent text-accent',
            'shadow-raise ring-4 ring-accent-soft/40',
            'transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/card:scale-105',
          )}
        >
          <Icon name={discipline.icon} size={19} />
        </span>
        <div className="min-w-0">
          <h3 className="text-gradient text-[18px] leading-tight font-semibold tracking-tight">
            {discipline.title}
          </h3>
          <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">{discipline.summary}</p>
        </div>
      </header>

      {/* Capability rows as a plain list. The lead row is marked by an accent
          rule rather than a numbered spine: the rows are areas of work, not
          ordered steps, and numbering them implied a sequence that is not
          there. The transparent rule on the others holds the alignment. */}
      <ul className="relative divide-y divide-border-base border-y border-border-base">
        {discipline.rows.map((row) => (
          <li
            key={row.label}
            className={cn(
              'flex min-w-0 flex-col border-l-2 px-4 py-3 transition-colors duration-200 sm:px-5',
              row.lead
                ? 'border-l-accent bg-gradient-to-r from-accent-soft to-transparent'
                : 'border-l-transparent hover:border-l-border-strong hover:bg-bg-subtle/50',
            )}
          >
            <span
              className={cn(
                'truncate text-[13px] font-medium',
                row.lead ? 'text-accent' : 'text-fg',
              )}
            >
              {row.label}
            </span>
            <span className="mt-1 truncate font-mono text-[11px] text-fg-subtle">{row.detail}</span>
          </li>
        ))}
      </ul>

      <div className="px-4 py-4 sm:px-5">
        <p className="font-mono text-label text-fg-subtle uppercase">Technologies</p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {technologies.map((technology) => (
            <li
              key={technology}
              className={cn(
                'rounded-full border border-border-base bg-bg-subtle px-2.5 py-[3px]',
                'font-mono text-[10px] text-fg-muted',
                'transition-colors duration-200 hover:border-accent-line hover:bg-accent-soft hover:text-accent',
              )}
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>

      {/* Figure first, caption under it: the number is the point. */}
      <dl className="grid grid-cols-3 border-t border-border-base bg-bg-subtle/40">
        {discipline.figures.map((figure, index) => (
          <div
            key={figure.label}
            className={cn('px-3 py-3.5 sm:px-5', index > 0 && 'border-l border-border-base')}
          >
            <dd
              className="text-gradient font-display text-[22px] leading-none font-semibold tabular-nums"
              data-tabular
            >
              {figure.value}
            </dd>
            <dt className="mt-1.5 font-mono text-[10px] leading-tight tracking-wide text-fg-subtle">
              {figure.label}
            </dt>
          </div>
        ))}
      </dl>
    </article>
  );
}

/**
 * Rotating showcase of the disciplines.
 *
 * Implemented as a tab set rather than a decorative carousel: each dot is a
 * real tab, the card is its panel, and arrow keys move between them. It
 * auto-advances slowly, pauses on hover and on focus, and can be stopped
 * outright — moving content needs a way to halt it (WCAG 2.2.2). Under
 * `prefers-reduced-motion` it never auto-advances and never animates; the
 * controls still work.
 */
export function SkillShowcase({ autoPlay = true }: { autoPlay?: boolean } = {}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const count = disciplines.length;
  const active = disciplines[index];
  const running = autoPlay && !hovered && !reduced;

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [running, count]);

  function onTabKeyDown(event: React.KeyboardEvent) {
    const moves: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: count - 1,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = ((next % count) + count) % count;
    go(target);
    tabRefs.current[target]?.focus();
  }

  return (
    <section
      aria-label="Skill areas"
      className="flex w-full flex-col items-center"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      <p className="mb-4 flex items-center gap-2.5 font-mono text-label uppercase text-accent">
        <span className="h-px w-7 bg-accent-line" aria-hidden />
        What I build
        <span className="h-px w-7 bg-accent-line" aria-hidden />
      </p>

      {/* Fixed minimum height so switching cards never shifts the hero. */}
      <div className="relative w-full min-h-[30rem]">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={active.id}
            id={`${baseId}-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active.id}`}
            tabIndex={0}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: reduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="w-full focus-visible:outline-none"
          >
            <DisciplineCard discipline={active} />
          </m.div>
        </AnimatePresence>
      </div>

      {/* Dots are the only control: hovering or focusing the strip halts the
          rotation, and each dot is a real tab, so a keyboard user takes
          control simply by reaching it. */}
      <div role="tablist" aria-label="Skill areas" className="mt-5 flex items-center gap-1.5">
        {disciplines.map((discipline, i) => {
          const selected = i === index;
          return (
            <button
              key={discipline.id}
              ref={(node) => {
                tabRefs.current[i] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${discipline.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${discipline.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => go(i)}
              onKeyDown={onTabKeyDown}
              title={discipline.title}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300 ease-[var(--ease-out-expo)]',
                selected ? 'w-7 bg-accent' : 'w-1.5 bg-border-strong hover:bg-fg-subtle',
              )}
            >
              <span className="sr-only">{discipline.title}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
