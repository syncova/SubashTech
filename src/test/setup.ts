import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

/*
  Deliberately no hooks here. Registering `afterEach` at module scope in a
  setup file fails this Vitest version with "failed to find the current suite"
  and aborts whole runs with zero tests executed. Unmounting is left to
  Testing Library's auto-cleanup, which each test file registers itself when
  it imports @testing-library/react under `globals: true`, and mocks are reset
  by `restoreMocks` in vitest.config.ts.
*/

// jsdom implements neither matchMedia nor IntersectionObserver, both of which
// the theme, motion and scroll-spy hooks rely on.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }),
});

class MockIntersectionObserver implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = '';
  readonly thresholds: readonly number[] = [];
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

window.scrollTo = () => {};
