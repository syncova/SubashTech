/**
 * Film-grain overlay.
 *
 * A fixed, non-interactive layer of fractal noise sitting above the page
 * background. At 3–6% opacity it is not visible as texture, but it stops large
 * flat fills and gradients from banding, which is what makes a dark interface
 * look flat and screenshot-like. Pure CSS, one repeated SVG, no paint cost
 * after the first frame.
 */
export function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] mix-blend-overlay"
      style={{
        opacity: 'var(--grain-opacity)',
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundSize: '180px 180px',
      }}
    />
  );
}
