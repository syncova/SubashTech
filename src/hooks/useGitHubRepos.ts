import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchPublicRepositories, GitHubError } from '@/services/github';
import type { GitHubRepository } from '@/types';

interface State {
  repositories: readonly GitHubRepository[];
  status: 'idle' | 'loading' | 'success' | 'error';
  error: GitHubError | null;
}

const SESSION_KEY = 'portfolio-github-repos';
const CACHE_TTL_MS = 10 * 60 * 1000;

interface CacheEntry {
  at: number;
  repositories: GitHubRepository[];
}

function readCache(username: string): GitHubRepository[] | null {
  try {
    const raw = window.sessionStorage.getItem(`${SESSION_KEY}:${username}`);
    if (!raw) return null;
    const entry = JSON.parse(raw) as CacheEntry;
    if (Date.now() - entry.at > CACHE_TTL_MS) return null;
    return entry.repositories;
  } catch {
    return null;
  }
}

function writeCache(username: string, repositories: readonly GitHubRepository[]): void {
  try {
    const entry: CacheEntry = { at: Date.now(), repositories: [...repositories] };
    window.sessionStorage.setItem(`${SESSION_KEY}:${username}`, JSON.stringify(entry));
  } catch {
    /* session storage unavailable; the fetch simply repeats next visit */
  }
}

/**
 * Loads public repositories, caching them per session so revisiting the
 * section does not spend another request against the 60/hour anonymous limit.
 */
export function useGitHubRepos(username: string, enabled = true) {
  const [state, setState] = useState<State>({
    repositories: [],
    status: 'idle',
    error: null,
  });
  const controllerRef = useRef<AbortController | null>(null);

  const load = useCallback(
    async (options?: { force?: boolean }) => {
      if (!options?.force) {
        const cached = readCache(username);
        if (cached) {
          setState({ repositories: cached, status: 'success', error: null });
          return;
        }
      }

      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;

      setState((current) => ({ ...current, status: 'loading', error: null }));

      try {
        const repositories = await fetchPublicRepositories(username, controller.signal);
        writeCache(username, repositories);
        setState({ repositories, status: 'success', error: null });
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setState({
          repositories: [],
          status: 'error',
          error:
            error instanceof GitHubError
              ? error
              : new GitHubError('Something went wrong loading repositories.', 'unknown'),
        });
      }
    },
    [username],
  );

  useEffect(() => {
    if (!enabled) return;
    void load();
    return () => controllerRef.current?.abort();
  }, [enabled, load]);

  return { ...state, reload: () => void load({ force: true }) };
}
