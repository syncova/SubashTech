import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { Card, Section, SectionHeading } from '@/components/ui';
import { lifecyclePhases } from '@/data/engineering';

/**
 * Engineering philosophy, expressed as the lifecycle rather than as adjectives.
 *
 * The phases are numbered because this one *is* a sequence — unlike the
 * capability tiles, where numbering would imply a ranking that does not exist.
 */
export function Philosophy() {
  return (
    <Section id="philosophy" width="wide">
      <SectionHeading
        id="philosophy"
        index="02"
        eyebrow="Engineering Philosophy"
        title="Beyond writing code. Owning the product."
        description="Code is one phase of nine. The work that decides whether a release holds up happens either side of it: understanding what the business actually needs, and staying with the result once it is in production."
      />

      <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {lifecyclePhases.map((phase, index) => (
          <Reveal key={phase.id} as="li" delay={index * 0.03} className="h-full">
            <Card interactive className="group h-full p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border-base bg-bg-subtle text-accent transition-colors duration-300 group-hover:border-accent-line group-hover:bg-accent-soft">
                  <Icon name={phase.icon} size={17} />
                </span>
                <span
                  className="font-mono text-[11px] text-fg-subtle tabular-nums"
                  data-tabular
                  aria-hidden
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-4 text-[15px] leading-snug font-semibold text-fg">{phase.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">{phase.detail}</p>
            </Card>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
