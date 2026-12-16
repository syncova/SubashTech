import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      globals: true,
      // Replaces the manual vi.restoreAllMocks() that used to live in
      // src/test/setup.ts; see the note there.
      restoreMocks: true,
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      css: false,
      include: ['src/**/*.{test,spec}.{ts,tsx}'],
      // A dynamic re-import after vi.resetModules() recompiles the module
      // graph, which can take several seconds while workers run in parallel.
      // The default 5s timeout makes those tests fail intermittently.
      testTimeout: 20000,
      hookTimeout: 20000,
    },
  }),
);
