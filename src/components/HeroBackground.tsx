import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Hero backdrop: a measured grid, two slow gradient washes and a set of faint
 * circuit traces that echo the bridge architecture of the work.
 *
 * CSS and inline SVG only — no canvas, no WebGL, no per-frame JavaScript. The
 * moving layers animate transform and opacity on composited elements, so they
 * stay off the main thread, and all of it stops under `prefers-reduced-motion`.
 * The layer is decorative and hidden from assistive technology.
 */
export function HeroBackground() {
  const reduced = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="tech-grid absolute inset-0" />

      <div
        className="absolute -top-48 left-[38%] size-[44rem] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
        style={{
          background: 'radial-gradient(circle at center, var(--glow) 0%, transparent 66%)',
          animation: reduced ? undefined : 'drift-a 24s ease-in-out infinite alternate',
        }}
      />
      <div
        className="absolute -right-40 top-32 size-[26rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, color-mix(in oklab, var(--signal-study) 11%, transparent) 0%, transparent 70%)',
          animation: reduced ? undefined : 'drift-b 30s ease-in-out infinite alternate',
        }}
      />

      <svg
        className="absolute inset-x-0 top-0 h-full w-full opacity-[0.13] dark:opacity-[0.2]"
        viewBox="0 0 1200 640"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="trace" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="url(#trace)" strokeWidth="1.1" strokeLinecap="round">
          <path d="M-20 118 H336 l40 40 H700 l40 -40 H1220" />
          <path d="M-20 298 H240 l48 48 H560 l56 -56 H900 l40 40 H1220" />
          <path d="M-20 468 H420 l44 -44 H780 l48 48 H1220" />
        </g>
        <g fill="var(--accent)" opacity="0.5">
          <circle cx="336" cy="118" r="2.4" />
          <circle cx="740" cy="118" r="2.4" />
          <circle cx="288" cy="346" r="2.4" />
          <circle cx="616" cy="290" r="2.4" />
          <circle cx="464" cy="424" r="2.4" />
          <circle cx="828" cy="472" r="2.4" />
        </g>
      </svg>

      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}
