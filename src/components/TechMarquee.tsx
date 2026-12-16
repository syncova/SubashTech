import { useCallback, useMemo, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import { skillCategories, skillLevels } from '@/data/skills';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { IconName, Skill, SkillLevel } from '@/types';
import { cn } from '@/utils/cn';

interface MarqueeSkill extends Skill {
  readonly category: string;
  readonly icon: IconName;
}

const levelStyles: Record<SkillLevel, string> = {
  production: 'border-status-teal/35 bg-status-teal/10 text-status-teal',
  'hands-on': 'border-accent-line bg-accent-soft text-accent',
  exposure: 'border-border-strong bg-bg-subtle text-fg-muted',
  learning: 'border-status-violet/30 bg-status-violet/10 text-status-violet',
};

const dotStyles: Record<SkillLevel, string> = {
  production: 'bg-status-teal',
  'hands-on': 'bg-accent',
  exposure: 'bg-fg-subtle',
  learning: 'bg-status-violet',
};

interface CardState {
  skill: MarqueeSkill;
  x: number;
  y: number;
  /** Card sits above the item when there is no room below it. */
  above: boolean;
}

const CARD_WIDTH = 272;
const CARD_HEIGHT = 168;

/**
 * Scrolling technology rail.
 *
 * Items draw only from technologies labelled `production` or `hands-on` in the
 * skills data, so the rail is a claim backed by the same source the skills
 * section uses rather than a hand-written list that could drift from it.
 *
 * Hover or focus an item: the scroll halts, the item lifts, and a card opens
 * with its experience level, context and group. Leaving or blurring dismisses
 * the card and the scroll resumes once the card is gone. Halting is not just
 * an affordance — WCAG 2.2.2 requires a way to stop moving content.
 *
 * The card is positioned `fixed` from the item's bounding rect because the rail
 * is `overflow-hidden`; a card rendered inside it would be clipped.
 */
export function TechMarquee() {
  const reduced = useReducedMotion();
  const [card, setCard] = useState<CardState | null>(null);
  const [hovered, setHovered] = useState(false);
  const closeTimer = useRef<number | null>(null);

  /**
   * The rail must stand still whenever the card is up, or the item the card
   * describes slides out from under its own pointer and the card — positioned
   * once from a bounding rect — ends up pointing at nothing. `hovered` also
   * covers the gaps between items, so crossing the rail does not restart it
   * between hovers.
   */
  const paused = hovered || card !== null;

  const items = useMemo<MarqueeSkill[]>(
    () =>
      skillCategories
        .flatMap((category) =>
          category.skills.map((skill) => ({
            ...skill,
            category: category.title,
            icon: category.icon,
          })),
        )
        .filter((skill) => skill.level === 'production' || skill.level === 'hands-on'),
    [],
  );

  const show = useCallback((element: HTMLElement, skill: MarqueeSkill) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);

    const rect = element.getBoundingClientRect();
    const above = rect.bottom + CARD_HEIGHT + 16 > window.innerHeight;
    // Keep the card inside the viewport at the ends of the rail.
    const half = CARD_WIDTH / 2;
    const x = Math.min(
      Math.max(rect.left + rect.width / 2, half + 12),
      window.innerWidth - half - 12,
    );

    setCard({ skill, x, y: above ? rect.top : rect.bottom, above });
  }, []);

  const dismiss = useCallback(() => {
    // A short delay stops the card flickering as the pointer crosses items.
    closeTimer.current = window.setTimeout(() => setCard(null), 110);
  }, []);

  const openGroup = useCallback(
    (categoryTitle: string) => {
      setCard(null);
      const target = document.getElementById('skills');
      target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      target?.setAttribute('data-highlight', categoryTitle);
    },
    [reduced],
  );

  function renderItem(skill: MarqueeSkill, key: string, duplicate = false) {
    const isActive = card?.skill.name === skill.name;

    return (
      <li key={key} className="flex items-center gap-7" aria-hidden={duplicate}>
        <button
          type="button"
          tabIndex={duplicate ? -1 : 0}
          onClick={() => openGroup(skill.category)}
          onPointerEnter={(event) => show(event.currentTarget, skill)}
          onPointerLeave={dismiss}
          onFocus={(event) => show(event.currentTarget, skill)}
          onBlur={dismiss}
          aria-describedby={isActive ? 'tech-card' : undefined}
          className={cn(
            'inline-flex items-center gap-2 rounded-md px-2 py-1',
            'font-mono text-xs whitespace-nowrap',
            'origin-center transition-all duration-200 ease-[var(--ease-out-expo)]',
            isActive
              ? 'scale-110 bg-accent-soft text-accent'
              : 'text-fg-subtle hover:scale-110 hover:bg-accent-soft hover:text-accent',
            'focus-visible:scale-110 focus-visible:text-accent',
          )}
        >
          <Icon name={skill.icon} size={13} className="shrink-0 opacity-80" />
          {skill.name}
          <span className="sr-only">
            {' '}
            — {skillLevels[skill.level].label}, {skill.category}
          </span>
        </button>
        <span className="size-1 shrink-0 rounded-full bg-border-strong" aria-hidden />
      </li>
    );
  }

  return (
    <>
      {reduced ? (
        <nav aria-label="Technologies" className="edge-fade-x overflow-x-auto scrollbar-slim">
          <ul className="flex w-max items-center gap-7 px-5">
            {items.map((skill) => renderItem(skill, skill.name))}
          </ul>
        </nav>
      ) : (
        <nav
          aria-label="Technologies"
          className="edge-fade-x overflow-hidden"
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocusCapture={() => setHovered(true)}
          onBlurCapture={() => setHovered(false)}
        >
          <div
            className="flex w-max items-center"
            style={{
              // The play state is inline because the `animation` shorthand is:
              // a class setting `animation-play-state` loses to it every time.
              animation: 'marquee-x 115s linear infinite',
              animationPlayState: paused ? 'paused' : 'running',
            }}
          >
            <ul className="flex shrink-0 items-center gap-7 pr-7">
              {items.map((skill) => renderItem(skill, skill.name))}
            </ul>
            {/* Second copy completes the seamless loop; hidden from assistive tech. */}
            <ul className="flex shrink-0 items-center gap-7 pr-7">
              {items.map((skill) => renderItem(skill, `${skill.name}-dup`, true))}
            </ul>
          </div>
        </nav>
      )}

      {card ? (
        <div
          id="tech-card"
          role="tooltip"
          style={{
            left: card.x,
            top: card.y,
            width: CARD_WIDTH,
            transform: `translateX(-50%) translateY(${card.above ? 'calc(-100% - 10px)' : '10px'})`,
          }}
          className={cn(
            'pointer-events-none fixed z-50',
            'panel-edge rounded-[var(--radius-card)] border border-border-strong bg-surface shadow-lift',
          )}
        >
          <div className="flex items-start gap-3 p-4">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-accent-line bg-accent-soft text-accent">
              <Icon name={card.skill.icon} size={16} />
            </span>

            <div className="min-w-0 flex-1">
              <p className="font-mono text-[13px] font-medium text-fg">{card.skill.name}</p>
              <span
                className={cn(
                  'mt-1.5 inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-medium',
                  levelStyles[card.skill.level],
                )}
              >
                <span
                  className={cn('size-1 rounded-full', dotStyles[card.skill.level])}
                  aria-hidden
                />
                {skillLevels[card.skill.level].label}
              </span>
            </div>
          </div>

          <p className="px-4 pb-3 text-xs leading-relaxed text-fg-muted">
            {card.skill.note ?? skillLevels[card.skill.level].description}
          </p>

          <p className="border-t border-border-base px-4 py-2.5 font-mono text-[10px] text-fg-subtle">
            {card.skill.category}
          </p>
        </div>
      ) : null}
    </>
  );
}
