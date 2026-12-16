import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data/navigation';
import { profile } from '@/data/profile';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import type { Theme } from '@/hooks/useTheme';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Container } from '@/components/ui/Container';
import { cn } from '@/utils/cn';

const sectionIds = navItems.map((item) => item.id);

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeSection = useScrollSpy(sectionIds, isHome);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The mobile sheet is a focus trap of last resort: lock the page behind it.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  /**
   * On the home route the logo is already pointing at the current URL, so the
   * router would do nothing. Scroll back to the top instead, which is what
   * clicking the wordmark is expected to do.
   */
  function handleLogoClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!isHome) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.replaceState(null, '', '/');
  }

  /** Anchor links must work from a detail route too, so route then scroll. */
  function handleNavigate(hash: string) {
    setMenuOpen(false);
    if (isHome) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', hash);
    } else {
      void navigate(`/${hash}`);
    }
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-border-base bg-bg/80 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/70'
          : 'border-b border-transparent',
      )}
    >
      <Container width="wide">
        <nav className="flex h-16 items-center justify-between gap-4" aria-label="Primary">
          <Link
            to="/"
            onClick={handleLogoClick}
            className="group inline-flex items-center gap-2.5 text-sm font-semibold text-fg"
            aria-label={`${profile.displayName} — home`}
          >
            <span className="flex size-8 items-center justify-center rounded-lg border border-border-strong bg-bg-subtle font-mono text-[11px] text-accent transition-colors duration-200 group-hover:border-accent-line group-hover:bg-accent-soft">
              {profile.initials}
            </span>
            <span className="hidden font-display tracking-[-0.02em] sm:inline">
              {profile.displayName}
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const active = isHome && activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(item.hash)}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'rounded-md px-3 py-1.5 text-[13px] transition-colors duration-200',
                      active
                        ? 'bg-accent-soft text-accent'
                        : 'text-fg-muted hover:bg-surface-hover hover:text-fg',
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border-base bg-surface text-fg-muted transition-colors duration-200 hover:border-border-strong hover:text-fg lg:hidden"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </Container>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-border-base bg-bg/95 backdrop-blur-xl lg:hidden"
        >
          <Container width="wide">
            <ul className="flex flex-col py-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(item.hash)}
                    className="w-full rounded-md px-2 py-3 text-left text-sm text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
