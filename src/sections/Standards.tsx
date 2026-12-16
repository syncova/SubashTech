import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { Card, Section, SectionHeading } from '@/components/ui';
import { standardGroups } from '@/data/engineering';

/** The practices the code, the pipeline and the releases are held to. */
export function Standards() {
  return (
    <Section id="standards" width="wide">
      <SectionHeading
        id="standards"
        index="07"
        eyebrow="Engineering Standards"
        title="The bar the work is held to"
        description="Standards are only real if they show up in the artefacts. Each of these can be checked against the code, the pipeline or the release it refers to."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {standardGroups.map((group, groupIndex) => (
          <Reveal key={group.id} delay={groupIndex * 0.06} className="h-full">
            <Card className="h-full p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-accent-line bg-accent-soft text-accent">
                  <Icon name={group.icon} size={17} />
                </span>
                <h3 className="text-[15px] font-semibold text-fg">{group.title}</h3>
              </div>

              <ul className="mt-4 flex flex-col divide-y divide-border-base">
                {group.standards.map((standard) => (
                  <li key={standard.title} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-[13.5px] font-medium text-fg">{standard.title}</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-fg-subtle">
                      {standard.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
