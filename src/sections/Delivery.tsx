import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { Card, Section, SectionHeading } from '@/components/ui';
import { deliveryPrinciples, deliveryStages } from '@/data/engineering';

/**
 * The delivery path, as a pipeline a reader can follow left to right.
 *
 * Rendered as an ordered list so the sequence survives without the visual
 * connectors — the arrows are decoration and are hidden from assistive tech.
 */
export function Delivery() {
  return (
    <Section id="delivery" width="wide">
      <SectionHeading
        id="delivery"
        index="06"
        eyebrow="How I Deliver"
        title="From requirement to production"
        description="Delivered means working software, verified quality, documentation and a release someone else can repeat — not a merged branch. These stages are the path every change travels, on work shared with client, platform and QA teams."
      />

      {/* ---- The pipeline ---- */}
      <Reveal>
        <Card tone="quiet" className="overflow-hidden p-0">
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {deliveryStages.map((stage, index) => (
              <li
                key={stage.id}
                className="relative border-border-base p-4 not-last:border-b sm:not-last:border-b-0 sm:[&:not(:nth-child(2n))]:border-r lg:[&:not(:nth-child(5n))]:border-r lg:[&:nth-child(-n+5)]:border-b"
              >
                <span
                  className="font-mono text-[10px] text-fg-subtle tabular-nums"
                  data-tabular
                  aria-hidden
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="mt-1.5 text-[13px] leading-snug font-medium text-fg">{stage.label}</p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-fg-subtle">{stage.detail}</p>
              </li>
            ))}
          </ol>
        </Card>
      </Reveal>

      {/* ---- What carries the pipeline ---- */}
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {deliveryPrinciples.map((principle, index) => (
          <Reveal key={principle.title} as="li" delay={index * 0.04} className="h-full">
            <Card interactive className="group h-full p-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border-base bg-bg-subtle text-accent transition-colors duration-300 group-hover:border-accent-line group-hover:bg-accent-soft">
                  <Icon name={principle.icon} size={17} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[15px] leading-snug font-semibold text-fg">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-fg-muted">
                    {principle.detail}
                  </p>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
