import { useMemo, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { Card, Section, SectionHeading } from '@/components/ui';
import { skillCategories, skillLevelOrder, skillLevels } from '@/data/skills';
import type { Skill, SkillCategory, SkillLevel } from '@/types';
import { cn } from '@/utils/cn';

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

function SkillPill({ skill }: { skill: Skill }) {
  const meta = skillLevels[skill.level];

  return (
    <li>
      <span
        title={skill.note ? `${meta.label} — ${skill.note}` : meta.label}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[13px] font-medium',
          'transition-transform duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-px',
          levelStyles[skill.level],
        )}
      >
        <span
          className={cn('size-1.5 shrink-0 rounded-full', dotStyles[skill.level])}
          aria-hidden
        />
        {skill.name}
        <span className="sr-only"> — {meta.label}</span>
      </span>
    </li>
  );
}

/**
 * Every group starts open: these are the page's substance, and a visitor should
 * not have to click to read them. The toggle is there to collapse a group once
 * read, not to reveal it.
 */
function CategoryCard({
  category,
  activeLevel,
}: {
  category: SkillCategory;
  activeLevel: SkillLevel | 'all';
}) {
  const [open, setOpen] = useState(true);

  const visible = useMemo(
    () =>
      activeLevel === 'all'
        ? category.skills
        : category.skills.filter((skill) => skill.level === activeLevel),
    [category.skills, activeLevel],
  );

  const panelId = `skills-panel-${category.id}`;
  const productionCount = visible.filter((skill) => skill.level === 'production').length;

  if (visible.length === 0) return null;

  return (
    <Card as="li" className="group/card flex h-full flex-col overflow-hidden">
      <div className="flex items-start gap-3.5 p-5">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border-base bg-bg-subtle text-accent transition-colors duration-300 group-hover/card:border-accent-line group-hover/card:bg-accent-soft">
          <Icon name={category.icon} size={18} />
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="text-h3 font-semibold text-fg">{category.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-fg-muted">{category.summary}</p>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? 'Collapse' : 'Expand'} ${category.title}`}
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-border-base text-fg-subtle transition-colors duration-200 hover:border-border-strong hover:text-fg"
        >
          {open ? <Minus size={13} aria-hidden /> : <Plus size={13} aria-hidden />}
        </button>
      </div>

      <div
        id={panelId}
        hidden={!open}
        className="flex flex-1 flex-col border-t border-border-base bg-bg-subtle/30 px-5 py-4"
      >
        <ul className="flex flex-wrap gap-1.5">
          {visible.map((skill) => (
            <SkillPill key={skill.name} skill={skill} />
          ))}
        </ul>

        <p className="mt-4 border-t border-border-base pt-3 font-mono text-[11px] text-fg-subtle">
          <span className="tabular-nums" data-tabular>
            {visible.length}
          </span>{' '}
          {visible.length === 1 ? 'technology' : 'technologies'}
          {productionCount > 0 ? (
            <>
              {' · '}
              <span className="tabular-nums" data-tabular>
                {productionCount}
              </span>{' '}
              used in production
            </>
          ) : null}
        </p>
      </div>
    </Card>
  );
}

export function Skills() {
  const [activeLevel, setActiveLevel] = useState<SkillLevel | 'all'>('all');

  const counts = useMemo(() => {
    const result = new Map<SkillLevel, number>();
    for (const category of skillCategories) {
      for (const skill of category.skills) {
        result.set(skill.level, (result.get(skill.level) ?? 0) + 1);
      }
    }
    return result;
  }, []);

  const total = useMemo(
    () => skillCategories.reduce((sum, category) => sum + category.skills.length, 0),
    [],
  );

  return (
    <Section id="skills" width="wide">
      <SectionHeading
        id="skills"
        index="02"
        eyebrow="Technical Skills"
        title="Skills, grouped by depth of experience"
        description="Each technology is labelled by the kind of experience behind it — production delivery, hands-on building, working exposure or active learning — rather than by a proficiency percentage. Every entry is one I can walk through in detail."
        aside={
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter skills by experience level"
          >
            <button
              type="button"
              onClick={() => setActiveLevel('all')}
              aria-pressed={activeLevel === 'all'}
              className={cn(
                'inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-[13px] font-medium transition-colors duration-200',
                activeLevel === 'all'
                  ? 'border-accent-line bg-accent-soft text-accent'
                  : 'border-border-base bg-surface text-fg-muted hover:border-border-strong hover:text-fg',
              )}
            >
              All
              <span className="font-mono text-[10px] tabular-nums opacity-60" data-tabular>
                {total}
              </span>
            </button>
            {skillLevelOrder.map((level) => {
              const meta = skillLevels[level];
              const active = activeLevel === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setActiveLevel(active ? 'all' : level)}
                  aria-pressed={active}
                  title={meta.description}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[13px] font-medium transition-colors duration-200',
                    active
                      ? levelStyles[level]
                      : 'border-border-base bg-surface text-fg-muted hover:border-border-strong hover:text-fg',
                  )}
                >
                  <span className={cn('size-1.5 rounded-full', dotStyles[level])} aria-hidden />
                  {meta.label}
                  <span className="font-mono text-[10px] tabular-nums opacity-60" data-tabular>
                    {counts.get(level) ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        }
      />

      <ul className="grid items-start gap-4 lg:grid-cols-2">
        {skillCategories.map((category) => (
          <CategoryCard key={category.id} category={category} activeLevel={activeLevel} />
        ))}
      </ul>

      <Reveal delay={0.05}>
        <dl className="mt-4 grid gap-4 rounded-[var(--radius-card)] border border-border-base bg-bg-subtle/40 p-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillLevelOrder.map((level) => {
            const meta = skillLevels[level];
            return (
              <div key={level} className="flex flex-col gap-1">
                <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-fg">
                  <span className={cn('size-1.5 rounded-full', dotStyles[level])} aria-hidden />
                  {meta.label}
                </dt>
                <dd className="text-xs leading-relaxed text-fg-muted">{meta.description}</dd>
              </div>
            );
          })}
        </dl>
      </Reveal>
    </Section>
  );
}
