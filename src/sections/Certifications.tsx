import { useMemo, useState } from 'react';
import { Award, ExternalLink, Search } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Card, EmptyState, Section, SectionHeading } from '@/components/ui';
import {
  certificationCategories,
  certificationSummary,
  certifications,
  credentialWalletUrl,
} from '@/data/certifications';
import { ButtonLink } from '@/components/ui';
import type { Certification, CertificationCategoryId } from '@/types';
import { cn } from '@/utils/cn';

type Filter = CertificationCategoryId | 'all';

function CertificationCard({ certification }: { certification: Certification }) {
  const category = certificationCategories.find((item) => item.id === certification.category);

  return (
    <Card interactive className="flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        {certification.imageUrl ? (
          <img
            src={certification.imageUrl}
            alt={`${certification.name} certificate`}
            loading="lazy"
            decoding="async"
            className="size-10 rounded-lg border border-border-base object-cover"
          />
        ) : (
          <span className="inline-flex size-10 items-center justify-center rounded-lg border border-border-base bg-bg-subtle text-accent">
            <Award size={18} strokeWidth={1.75} aria-hidden />
          </span>
        )}
        <span className="rounded-md border border-border-base bg-bg-subtle px-2 py-0.5 font-mono text-[11px] text-fg-subtle">
          {certification.issuer}
        </span>
      </div>

      <h3 className="mt-4 text-h3 font-semibold text-fg">{certification.name}</h3>
      <p className="mt-1.5 text-xs text-accent">{category?.title}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{certification.focus}</p>

      {certification.credentialUrl ? (
        <a
          href={certification.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 border-t border-border-base pt-3.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          {/* Resolves to the issuer's own credential page, not to this site. */}
          <span className="link-underline">Verify on Temenos</span>
          <ExternalLink size={13} aria-hidden />
          <span className="sr-only"> — opens {certification.name} at credentials.temenos.com</span>
        </a>
      ) : null}
    </Card>
  );
}

export function Certifications() {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const result = new Map<CertificationCategoryId, number>();
    for (const certification of certifications) {
      result.set(certification.category, (result.get(certification.category) ?? 0) + 1);
    }
    return result;
  }, []);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return certifications.filter((certification) => {
      const matchesCategory = filter === 'all' || certification.category === filter;
      const matchesQuery =
        needle.length === 0 ||
        certification.name.toLowerCase().includes(needle) ||
        certification.focus.toLowerCase().includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  return (
    <Section id="certifications" width="wide">
      <SectionHeading
        id="certifications"
        index="08"
        eyebrow="Temenos Certifications"
        title={certificationSummary.heading}
        description={certificationSummary.subtitle}
        aside={
          <ButtonLink href={credentialWalletUrl} external variant="outline" size="sm">
            Temenos credential wallet
            <ExternalLink size={13} aria-hidden />
          </ButtonLink>
        }
      />

      <Reveal>
        <div className="mb-8 flex flex-col gap-4">
          <div className="relative max-w-sm">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-subtle"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search certifications"
              aria-label="Search certifications"
              className="h-10 w-full rounded-lg border border-border-base bg-surface pl-9 pr-3 text-sm text-fg transition-colors placeholder:text-fg-subtle focus:border-accent-line focus:outline-none"
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter certifications by category"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              aria-pressed={filter === 'all'}
              className={cn(
                'inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-[13px] font-medium transition-colors',
                filter === 'all'
                  ? 'border-accent-line bg-accent-soft text-accent'
                  : 'border-border-base bg-surface text-fg-muted hover:border-border-strong hover:text-fg',
              )}
            >
              All
              <span className="font-mono text-[11px] opacity-60">{certifications.length}</span>
            </button>
            {certificationCategories.map((category) => {
              const active = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setFilter(active ? 'all' : category.id)}
                  aria-pressed={active}
                  title={category.description}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-[13px] font-medium transition-colors',
                    active
                      ? 'border-accent-line bg-accent-soft text-accent'
                      : 'border-border-base bg-surface text-fg-muted hover:border-border-strong hover:text-fg',
                  )}
                >
                  {category.title}
                  <span className="font-mono text-[11px] opacity-60">
                    {counts.get(category.id) ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <p aria-live="polite" className="sr-only">
        {visible.length} of {certifications.length} certifications shown
      </p>

      {visible.length === 0 ? (
        <EmptyState
          icon="layers"
          title="No certifications match that search"
          description="Try a different term, or clear the filters to see all ten certifications."
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((certification, index) => (
            <Reveal
              key={certification.id}
              as="li"
              delay={Math.min(index * 0.03, 0.24)}
              className="h-full"
            >
              <CertificationCard certification={certification} />
            </Reveal>
          ))}
        </ul>
      )}

      <Reveal delay={0.05}>
        <p className="mt-7 max-w-[80ch] text-xs leading-relaxed text-fg-subtle">
          Each card links to its official Temenos credential page. Issue dates and credential
          numbers are not reproduced here — the issuer's page is the authority on those, so
          restating them would add a second source to keep in step with the first.
        </p>
      </Reveal>
    </Section>
  );
}
