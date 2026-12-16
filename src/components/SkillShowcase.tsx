import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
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

  return (
    <article className="panel-edge overflow-hidden rounded-[var(--radius-panel)] border border-border-base bg-surface shadow-lift">
      {/* Title bar, matching the hero panel's language. */}
      <header className="flex items-center gap-2.5 border-b border-border-base bg-bg-subtle/70 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-status-teal/70" />
          <span className="size-2 rounded-full bg-status-amber/60" />
          <span className="size-2 rounded-full bg-border-strong" />
        </span>
        <span className="font-mono text-[11px] tracking-tight text-fg-muted">
          {discipline.handle}
        </span>
        <span
          className={cn(
            'ml-auto inline-flex items-center gap-1.5 font-mono text-[10px]',
            discipline.status === 'production' ? 'text-status-teal' : 'text-status-amber',
          )}
        >
          <span
            className={cn(
              'size-1.5 rounded-full',
              discipline.status === 'production' ? 'bg-status-teal' : 'bg-status-amber',
            )}
            aria-hidden
          />
          {discipline.status}
        </span>
      </header>

      <div className="px-4 py-4 sm:px-5 sm:py-5">
        <div className="flex items-start gap-3.5">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-accent-line bg-accent-soft text-accent">
            <Icon name={discipline.icon} size={18} />
          </span>
          <div className="min-w-0">
            <h3 className="text-[17px] font-semibold text-fg">{discipline.title}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">{discipline.summary}</p>
          </div>
        </div>

        {/* Capability rows on a spine, as in the hero panel. */}
        <ol className="relative mt-5">
          <span
            className="absolute left-[11px] top-3 bottom-3 w-px bg-gradient-to-b from-border-strong to-accent"
            aria-hidden
          />
          {discipline.rows.map((row, index) => (
            <li key={row.label} className="relative flex items-start gap-3 py-[5px]">
              <span
                className={cn(
                  'relative z-10 mt-[3px] flex size-[23px] shrink-0 items-center justify-center rounded-full border font-mono text-[9px] tabular-nums',
                  row.lead
                    ? 'border-accent bg-accent text-accent-fg'
                    : 'border-border-strong bg-surface text-fg-subtle',
                )}
                data-tabular
                aria-hidden
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span
                className={cn(
                  'min-w-0 flex-1 rounded-lg border px-3 py-2',
                  row.lead
                    ? 'border-accent-line bg-accent-soft'
                    : 'border-border-base bg-bg-subtle/40',
                )}
              >
                <span
                  className={cn(
                    'block truncate font-mono text-[12.5px]',
                    row.lead ? 'font-medium text-accent' : 'text-fg',
                  )}
                >
                  {row.label}
                </span>
                <span className="mt-0.5 block truncate text-[11px] text-fg-subtle">
                  {row.detail}
                </span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-5 border-t border-border-base pt-4">
          <p className="font-mono text-label uppercase text-fg-subtle">Technologies</p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded border border-border-base bg-bg-subtle px-1.5 py-[3px] font-mono text-[10px] text-fg-muted"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>

        <dl className="mt-4 flex items-stretch border-t border-border-base pt-3.5">
          {discipline.figures.map((figure, index) => (
            <div
              key={figure.label}
              className={cn(
                'flex flex-1 flex-col',
                index > 0 && 'border-l border-border-base pl-3.5',
              )}
            >
              <dt className="font-mono text-[10px] text-fg-subtle">{figure.label}</dt>
              <dd
                className="mt-0.5 font-display text-[17px] font-semibold leading-none text-fg tabular-nums"
                data-tabular
              >
                {figure.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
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
          <motion.div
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
          </motion.div>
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
