import { Icon } from '@/components/Icon';
import { Card, TechChip } from '@/components/ui';
import type { Engagement } from '@/types';

/**
 * One project inside a role. The engagements overlap in time, so each carries
 * its own period rather than sitting at a single point on the timeline.
 */
export function EngagementCard({ engagement, index }: { engagement: Engagement; index: number }) {
  return (
    <Card className="h-full p-5 sm:p-6">
      <div className="flex items-start gap-3.5">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border-base bg-bg-subtle text-accent">
          <Icon name={engagement.icon} size={18} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h4 className="text-[17px] font-semibold text-fg">{engagement.name}</h4>
            {engagement.ongoing ? (
              <span className="inline-flex items-center gap-1.5 rounded border border-status-teal/30 bg-status-teal/10 px-1.5 py-0.5 font-mono text-[10px] text-status-teal">
                <span className="size-1 rounded-full bg-status-teal" aria-hidden />
                active
              </span>
            ) : null}
          </div>

          <p className="mt-1 font-mono text-[11px] text-accent">{engagement.platform}</p>
          <p className="mt-0.5 font-mono text-[11px] text-fg-subtle tabular-nums" data-tabular>
            {engagement.period}
          </p>
        </div>

        <span
          className="shrink-0 font-mono text-[11px] text-fg-subtle tabular-nums"
          data-tabular
          aria-hidden
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-fg-muted">{engagement.summary}</p>

      <div className="mt-5 flex flex-col gap-4">
        {engagement.contributions.map((group) => (
          <div key={group.area}>
            <h5 className="font-mono text-label uppercase text-fg-subtle">{group.area}</h5>
            <ul className="mt-2 flex flex-col gap-1.5">
              {group.items.map((item) => (
                <li
                  key={item.slice(0, 40)}
                  className="flex gap-2.5 text-sm leading-relaxed text-fg-muted"
                >
                  <span
                    className="mt-[0.5rem] size-1 shrink-0 rounded-full bg-accent/60"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-5 border-t border-border-base pt-4">
        <h5 className="sr-only">Technologies used on {engagement.name}</h5>
        <ul className="flex flex-wrap gap-1.5">
          {engagement.technologies.map((technology) => (
            <li key={technology}>
              <TechChip>{technology}</TechChip>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
