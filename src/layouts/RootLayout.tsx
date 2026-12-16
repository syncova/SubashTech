import { Suspense, useEffect } from 'react';
import { LazyMotion, domAnimation } from 'framer-motion';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { useTheme } from '@/hooks/useTheme';
import { Grain } from '@/components/Grain';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Spinner } from '@/components/ui/Spinner';

/** Routes land on a hash when navigated to from a detail page; honour it. */
function HashScroll() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(id);
  }, [hash, pathname]);

  return null;
}

export function RootLayout() {
  const { theme, toggleTheme } = useTheme();

  return (
    /**
     * `LazyMotion` + the `m` component ship only the DOM animation features
     * this site uses, instead of the whole `motion` runtime. `strict` makes a
     * stray `motion.*` import fail loudly rather than quietly pulling the full
     * bundle back in. No layout or drag animations exist here, so
     * `domAnimation` is the complete feature set.
     */
    <LazyMotion features={domAnimation} strict>
      <div className="flex min-h-dvh flex-col bg-bg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-accent-fg"
        >
          Skip to main content
        </a>

        <Header theme={theme} onToggleTheme={toggleTheme} />
        <ScrollProgress />

        <main id="main" className="flex-1 pt-16">
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center">
                <Spinner label="Loading page" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>

        <Footer />
        <Grain />
        <HashScroll />
        <ScrollRestoration getKey={(location) => location.pathname} />
      </div>
    </LazyMotion>
  );
}
