import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { Card, Section, SectionHeading } from '@/components/ui';
import { aboutNarrative, capabilities, quickFacts } from '@/data/about';
import { internationalExposure } from '@/data/experience';
import { profile } from '@/data/profile';

export function About() {
  return (
    <Section id="about" width="wide" divider={false}>
      <SectionHeading
        id="about"
        index="01"
        eyebrow="About"
        title="From product code down to the C security core beneath it"
        description={profile.positioning}
      />

      {/*
        Bento layout: the narrative occupies the wide cell, supporting panels
        stack beside it, and the capability tiles run beneath at a smaller
        scale. Cells differ in size because the content differs in weight.
      */}
      <div className="grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-7 xl:col-span-8">
          <Card className="h-full p-6 sm:p-8">
            <div className="flex flex-col gap-5">
              {aboutNarrative.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className={
                    index === 0
                      ? 'text-base leading-[1.7] text-fg sm:text-[17px]'
                      : 'text-[15px] leading-[1.75] text-fg-muted'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Card>
        </Reveal>

        <div className="flex flex-col gap-4 lg:col-span-5 xl:col-span-4">
          <Reveal delay={0.06}>
            <Card tone="quiet" className="p-5 sm:p-6">
              <h3 className="font-mono text-label uppercase text-fg-subtle">At a glance</h3>
              <dl className="mt-4 flex flex-col divide-y divide-[var(--border)]">
                {quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                  >
                    <dt className="shrink-0 text-xs text-fg-subtle">{fact.label}</dt>
                    <dd className="text-right text-[13px] font-medium text-fg">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Reveal>

          <Reveal delay={0.12}>
            <Card tone="feature" className="p-5 pl-6 sm:p-6 sm:pl-7">
              <p className="font-mono text-label uppercase text-accent">
                International delivery · {internationalExposure.country}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                {internationalExposure.description}
              </p>
            </Card>
          </Reveal>

          <Reveal delay={0.18}>
            <Card tone="quiet" className="p-5 sm:p-6">
              <h3 className="font-mono text-label uppercase text-fg-subtle">Current interests</h3>
              <ul className="mt-3.5 flex flex-wrap gap-1.5">
                {profile.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded border border-border-base bg-surface px-2 py-1 text-xs text-fg-muted"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>

      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((capability, index) => (
          <Reveal key={capability.id} as="li" delay={index * 0.04} className="h-full">
            <Card interactive className="group h-full p-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border-base bg-bg-subtle text-accent transition-colors duration-300 group-hover:border-accent-line group-hover:bg-accent-soft">
                  <Icon name={capability.icon} size={17} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-h3 font-semibold text-fg">{capability.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                    {capability.description}
                  </p>
                  <p className="mt-3 border-t border-border-base pt-3 font-mono text-[11px] leading-relaxed text-fg-subtle">
                    {capability.evidence}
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
