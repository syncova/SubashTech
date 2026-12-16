import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Highlights } from './Highlights';
import { certifications } from '@/data/certifications';
import { getProjectBySlug } from '@/data/projects';

/**
 * The figures strip must stay tied to the content it counts. If a project or a
 * certification is added or removed, these assertions fail rather than letting
 * the page display a number that is no longer true.
 */
describe('Highlights', () => {
  it('reports the real certification count', () => {
    render(<Highlights />);
    expect(screen.getByText(String(certifications.length))).toBeInTheDocument();
  });

  it('reports a module count matching the security framework capabilities', () => {
    render(<Highlights />);

    const framework = getProjectBySlug('native-mobile-security-framework');
    const detectionCapabilities = (framework?.features ?? []).filter((feature) =>
      /detection/iu.test(feature),
    );
    // Five "… detection" capabilities plus runtime integrity verification.
    expect(detectionCapabilities).toHaveLength(5);
    expect(screen.getByText('6')).toBeInTheDocument();
    expect(screen.getByText('detection modules')).toBeInTheDocument();
  });

  it('pairs every figure with a label and a source', () => {
    const { container } = render(<Highlights />);

    const terms = container.querySelectorAll('dt');
    const descriptions = container.querySelectorAll('dd');

    expect(terms.length).toBeGreaterThan(0);
    // One term (what is counted) and two descriptions (the count, its source).
    expect(descriptions).toHaveLength(terms.length * 2);

    for (const term of terms) {
      expect(term.textContent?.trim()).not.toBe('');
    }
  });
});
