import type { GitHubRepository } from '@/types';

const GITHUB_API = 'https://api.github.com';

/**
 * A request that never settles leaves the section spinning forever, which
 * reads as a broken page. Give up and show the error state instead.
 */
const REQUEST_TIMEOUT_MS = 8000;

/**
 * `AbortSignal.any` and `AbortSignal.timeout` are recent; on a browser without
 * them the request simply runs without a deadline rather than throwing.
 */
function withTimeout(signal?: AbortSignal): AbortSignal | null {
  const supported =
    typeof AbortSignal !== 'undefined' &&
    typeof AbortSignal.timeout === 'function' &&
    typeof AbortSignal.any === 'function';

  if (!supported) return signal ?? null;

  const deadline = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  return signal ? AbortSignal.any([signal, deadline]) : deadline;
}

export class GitHubError extends Error {
  constructor(
    message: string,
    readonly kind: 'rate-limit' | 'not-found' | 'network' | 'unknown',
    readonly retryAt?: Date,
  ) {
    super(message);
    this.name = 'GitHubError';
  }
}

interface RawRepository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  updated_at: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
}

function toRepository(raw: RawRepository): GitHubRepository {
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    htmlUrl: raw.html_url,
    language: raw.language,
    stars: raw.stargazers_count,
    forks: raw.forks_count,
    topics: raw.topics ?? [],
    updatedAt: raw.updated_at,
    isFork: raw.fork,
  };
}

/**
 * Fetches public repositories for a user.
 *
 * Unauthenticated on purpose — a token in a static frontend bundle would be
 * public. That caps the caller at GitHub's 60 requests/hour per IP, so
 * rate-limit responses are a normal condition and are surfaced as such rather
 * than treated as a failure. Nothing is ever synthesised when the API is
 * unavailable.
 */
export async function fetchPublicRepositories(
  username: string,
  signal?: AbortSignal,
): Promise<readonly GitHubRepository[]> {
  let response: Response;

  try {
    response = await fetch(
      `${GITHUB_API}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        signal: withTimeout(signal),
      },
    );
  } catch (error) {
    // A timeout aborts with TimeoutError, which is a network condition the
    // visitor should see — unlike AbortError, which is this app navigating away.
    if (error instanceof DOMException && error.name === 'TimeoutError') {
      throw new GitHubError('The GitHub API did not respond in time.', 'network');
    }
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new GitHubError('Could not reach the GitHub API.', 'network');
  }

  if (response.status === 403 || response.status === 429) {
    const reset = response.headers.get('x-ratelimit-reset');
    const retryAt = reset ? new Date(Number(reset) * 1000) : undefined;
    throw new GitHubError(
      'GitHub’s public API rate limit has been reached for this network.',
      'rate-limit',
      retryAt,
    );
  }

  if (response.status === 404) {
    throw new GitHubError(`No public GitHub profile found for “${username}”.`, 'not-found');
  }

  if (!response.ok) {
    throw new GitHubError(`GitHub API responded with ${response.status}.`, 'unknown');
  }

  const payload = (await response.json()) as RawRepository[];

  return payload
    .filter((repo) => !repo.private && !repo.archived)
    .map(toRepository)
    .sort((a, b) => {
      if (a.isFork !== b.isFork) return a.isFork ? 1 : -1;
      if (b.stars !== a.stars) return b.stars - a.stars;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
}
