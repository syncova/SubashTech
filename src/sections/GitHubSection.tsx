import { useMemo } from 'react';
import { ExternalLink, GitFork, RefreshCw, Star } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import {
  Button,
  ButtonLink,
  Card,
  EmptyState,
  Section,
  SectionHeading,
  Skeleton,
  TechChip,
} from '@/components/ui';
import { githubUsername } from '@/data/profile';
import { noteFor } from '@/data/repositories';
import { useGitHubRepos } from '@/hooks/useGitHubRepos';
import type { GitHubRepository } from '@/types';
import { formatRelativeTime } from '@/utils/format';

const MAX_VISIBLE = 6;

function RepositoryCard({ repository }: { repository: GitHubRepository }) {
  const note = noteFor(repository.name);
  // GitHub's own description always wins; the local note is only a fallback.
  const description = repository.description ?? note?.description ?? null;
  const chips = repository.topics.length > 0 ? repository.topics : (note?.focus ?? []);

  return (
    <Card interactive className="group flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-fg">
          <a
            href={repository.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="before:absolute before:inset-0 before:content-['']"
          >
            {repository.name}
          </a>
        </h3>
        <ExternalLink
          size={14}
          className="shrink-0 text-fg-subtle transition-colors group-hover:text-accent"
          aria-hidden
        />
      </div>

      <div className="mt-2 flex-1">
        {description ? (
          <p className="text-sm leading-relaxed text-fg-muted">{description}</p>
        ) : (
          <p className="text-sm leading-relaxed text-fg-subtle">
            No description on GitHub yet. Open the repository to read the source.
          </p>
        )}
        {description && !repository.description ? (
          // Makes the provenance explicit: this line is the author's, not GitHub's.
          <p className="mt-1.5 font-mono text-[10px] text-fg-subtle">Author summary</p>
        ) : null}
      </div>

      {chips.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {chips.slice(0, 5).map((chip) => (
            <li key={chip}>
              <TechChip>{chip}</TechChip>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border-base pt-3.5 text-xs text-fg-subtle">
        {repository.language ? (
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-accent" aria-hidden />
            {repository.language}
          </span>
        ) : null}
        {/* Counts are rendered only when the API actually returns them. */}
        {repository.stars > 0 ? (
          <span className="inline-flex items-center gap-1">
            <Star size={12} aria-hidden />
            {repository.stars}
            <span className="sr-only"> stars</span>
          </span>
        ) : null}
        {repository.forks > 0 ? (
          <span className="inline-flex items-center gap-1">
            <GitFork size={12} aria-hidden />
            {repository.forks}
            <span className="sr-only"> forks</span>
          </span>
        ) : null}
        <span className="ml-auto font-mono">
          Updated {formatRelativeTime(repository.updatedAt)}
        </span>
      </div>
    </Card>
  );
}

export function GitHubSection() {
  const { repositories, status, error, reload } = useGitHubRepos(githubUsername);

  // Curated ordering: the note weight decides which work leads, and the API's
  // own ordering (stars, then recency) breaks ties.
  const visible = useMemo(
    () =>
      [...repositories]
        .sort((a, b) => (noteFor(b.name)?.weight ?? 0) - (noteFor(a.name)?.weight ?? 0))
        .slice(0, MAX_VISIBLE),
    [repositories],
  );

  return (
    <Section id="github" width="wide">
      <SectionHeading
        id="github"
        index="07"
        eyebrow="Open Source"
        title="Public repositories"
        description="Loaded live from the GitHub REST API. Only public repositories appear, and stars and forks are shown exactly as the API reports them — no contribution graphs or activity statistics are reconstructed here."
      />

      {status === 'loading' || status === 'idle' ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-busy="true">
          {Array.from({ length: 3 }, (_, index) => (
            <Card key={index} className="p-5">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="mt-3 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-4/5" />
              <Skeleton className="mt-5 h-4 w-1/3" />
            </Card>
          ))}
          <p className="sr-only" role="status">
            Loading public repositories
          </p>
        </div>
      ) : null}

      {status === 'error' && error ? (
        <EmptyState
          icon="github"
          tone="error"
          title={
            error.kind === 'rate-limit'
              ? 'GitHub rate limit reached'
              : 'Repositories could not be loaded'
          }
          description={
            error.kind === 'rate-limit' && error.retryAt
              ? `${error.message} Access resets ${formatRelativeTime(error.retryAt.toISOString())}. The profile is still available directly on GitHub.`
              : `${error.message} The profile is still available directly on GitHub.`
          }
          action={
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button variant="outline" size="sm" onClick={reload}>
                <RefreshCw size={14} aria-hidden />
                Try again
              </Button>
              <ButtonLink
                href={`https://github.com/${githubUsername}`}
                external
                variant="secondary"
                size="sm"
              >
                Open GitHub profile
              </ButtonLink>
            </div>
          }
        />
      ) : null}

      {status === 'success' && visible.length === 0 ? (
        <EmptyState
          icon="github"
          title="No public repositories yet"
          description="There are no public repositories on this profile at the moment. Private work and client projects are not listed here."
          action={
            <ButtonLink
              href={`https://github.com/${githubUsername}`}
              external
              variant="secondary"
              size="sm"
            >
              Open GitHub profile
            </ButtonLink>
          }
        />
      ) : null}

      {status === 'success' && visible.length > 0 ? (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((repository, index) => (
              <Reveal
                key={repository.id}
                delay={Math.min(index * 0.04, 0.2)}
                className="h-full [&>*]:h-full"
              >
                <RepositoryCard repository={repository} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs text-fg-subtle">
                Showing {visible.length} of {repositories.length} public repositories
              </p>
              <ButtonLink
                href={`https://github.com/${githubUsername}`}
                external
                variant="outline"
                size="sm"
              >
                View all on GitHub
                <ExternalLink size={13} aria-hidden />
              </ButtonLink>
            </div>
          </Reveal>
        </>
      ) : null}
    </Section>
  );
}
