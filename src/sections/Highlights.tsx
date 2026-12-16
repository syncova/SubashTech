import { Reveal } from '@/components/Reveal';
import { Container } from '@/components/ui';

/**
 * Figures strip.
 *
 * Every number here counts a real artifact described elsewhere on the page, and
 * each carries the work it comes from. There are no vanity metrics — no project
 * totals, no satisfaction scores, no years-of-experience inflation — because
 * none of those could be substantiated in an interview.
 */
const figures = [
  {
    value: '10',
    unit: 'certifications',
    source: 'Temenos, across digital banking, technical and delivery tracks',
  },
  {
    value: '6',
    unit: 'detection modules',
    source: 'Root, jailbreak, emulator, debugger, hooking and tampering',
  },
  {
    value: '19',
    unit: 'banking APIs documented',
    source: 'Captured during System Integration Testing',
  },
  {
    value: '3',
    unit: 'concurrent engagements',
    source: 'Temenos digital banking, a React Native application and an enterprise AI platform',
  },
] as const;

export function Highlights() {
  return (
    <section aria-label="Work in figures" className="py-14 sm:py-16">
      <Container width="wide">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-x-10 lg:grid-cols-4">
          {figures.map((figure, index) => (
            <Reveal key={figure.unit} delay={index * 0.06}>
              {/*
                The term is the thing being counted and the descriptions are the
                count and its source, which is the correct reading order for a
                screen reader. `order` puts the number on top visually without
                duplicating any text into an sr-only node.
              */}
              <div className="relative flex flex-col border-t border-border-strong pt-4">
                {/* Short accent tick on the rule above each figure. */}
                <span className="absolute -top-px left-0 h-px w-8 bg-accent" aria-hidden />

                <dt className="order-2 mt-1.5 text-sm font-medium text-fg">{figure.unit}</dt>
                <dd
                  className="order-1 font-display text-4xl font-semibold tracking-[-0.04em] text-fg tabular-nums sm:text-5xl"
                  data-tabular
                >
                  {figure.value}
                </dd>
                <dd className="order-3 mt-1 text-xs leading-relaxed text-fg-subtle">
                  {figure.source}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
