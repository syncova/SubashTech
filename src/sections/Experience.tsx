import { Briefcase, MapPin } from 'lucide-react';
import { EngagementCard } from '@/components/EngagementCard';
import { Reveal } from '@/components/Reveal';
import { Card, Section, SectionHeading, TechChip } from '@/components/ui';
import { experience } from '@/data/experience';
import { durationSince } from '@/utils/format';

export function Experience() {
  return (
    <Section id="experience" width="wide">
      <SectionHeading
        id="experience"
        index="04"
        eyebrow="Experience"
        title="Career timeline"
        description="Enterprise digital banking delivery: the platforms, the engineering and the responsibilities behind each role."
      />

      <ol className="relative flex flex-col gap-8">
        {/* The rail is decorative; the ordered list carries the real semantics. */}
        <span
          className="absolute left-[15px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent/50 via-border-strong to-transparent sm:block"
          aria-hidden
        />

        {experience.map((item, index) => (
          <li key={item.id} className="relative sm:pl-12">
            <span
              className="absolute left-0 top-1.5 hidden size-8 items-center justify-center rounded-full border border-border-strong bg-surface text-accent sm:flex"
              aria-hidden
            >
              <Briefcase size={14} strokeWidth={1.75} />
            </span>

            <Reveal delay={index * 0.06}>
              <Card className="p-5 sm:p-7">
                <div className="flex flex-col gap-3 border-b border-border-base pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-fg">{item.role}</h3>
                    <p className="mt-1.5 text-[15px] font-medium text-accent">{item.company}</p>
                    <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={12} strokeWidth={1.75} aria-hidden />
                        {item.location}
                      </span>
                      <span aria-hidden className="text-border-strong">
                        ·
                      </span>
                      <span>{item.employmentType}</span>
                      <span aria-hidden className="text-border-strong">
                        ·
                      </span>
                      <span>{item.domain}</span>
                    </p>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <p className="font-mono text-xs text-fg tabular-nums" data-tabular>
                      {item.start} — {item.end ?? 'Present'}
                    </p>
                    {item.end === null ? (
                      <p className="mt-1 font-mono text-[11px] text-fg-subtle">
                        {durationSince('2024-01')}
                      </p>
                    ) : null}
                  </div>
                </div>

                <p className="mt-5 text-[15px] leading-relaxed text-fg-muted">{item.summary}</p>

                <div className="mt-7">
                  <h4 className="font-mono text-label uppercase text-fg-subtle">
                    Project engagements
                    <span className="ml-2 text-fg-subtle/70 tabular-nums" data-tabular>
                      {item.engagements.length}
                    </span>
                  </h4>

                  {/* Concurrent, not sequential: each engagement carries its own period. */}
                  <ul className="mt-4 grid gap-4 xl:grid-cols-3">
                    {item.engagements.map((engagement, engagementIndex) => (
                      <li key={engagement.id} className="h-full">
                        <EngagementCard engagement={engagement} index={engagementIndex} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-border-base pt-5">
                  <h4 className="sr-only">Technologies across the role</h4>
                  <ul className="flex flex-wrap gap-1.5">
                    {item.technologies.map((technology) => (
                      <li key={technology}>
                        <TechChip>{technology}</TechChip>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
