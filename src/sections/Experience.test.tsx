import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { Experience } from './Experience';
import { experience } from '@/data/experience';

describe('Experience timeline', () => {
  it('renders every engagement with its platform and period', () => {
    render(<Experience />);

    for (const role of experience) {
      for (const engagement of role.engagements) {
        const heading = screen.getByRole('heading', { name: engagement.name });
        expect(heading).toBeInTheDocument();

        // Each engagement card is one list item, which is a stable scope.
        const card = heading.closest('li');
        expect(card).not.toBeNull();
        // ADBLite's platform ("React Native") is also one of its technology
        // chips, so the platform may legitimately appear more than once.
        expect(
          within(card as HTMLElement).getAllByText(engagement.platform).length,
        ).toBeGreaterThan(0);
        expect(within(card as HTMLElement).getByText(engagement.period)).toBeInTheDocument();
      }
    }
  });

  it('lists every contribution bullet for each engagement', () => {
    render(<Experience />);

    for (const role of experience) {
      for (const engagement of role.engagements) {
        for (const group of engagement.contributions) {
          for (const item of group.items) {
            expect(screen.getByText(item)).toBeInTheDocument();
          }
        }
      }
    }
  });

  it('marks ongoing engagements as active', () => {
    render(<Experience />);

    const ongoing = experience.flatMap((role) =>
      role.engagements.filter((engagement) => engagement.ongoing),
    );
    expect(screen.getAllByText('active')).toHaveLength(ongoing.length);
  });
});

describe('engagement data integrity', () => {
  it('gives every engagement a unique id, a period and at least one contribution', () => {
    for (const role of experience) {
      const ids = role.engagements.map((engagement) => engagement.id);
      expect(new Set(ids).size).toBe(ids.length);

      for (const engagement of role.engagements) {
        expect(engagement.period.trim()).not.toBe('');
        expect(engagement.contributions.length).toBeGreaterThan(0);
        expect(engagement.technologies.length).toBeGreaterThan(0);
        for (const group of engagement.contributions) {
          expect(group.items.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('never states a precise date range for a period given only as a duration', () => {
    for (const role of experience) {
      for (const engagement of role.engagements) {
        if (engagement.period.startsWith('Approx.')) {
          // An approximate period must not also carry a specific start month.
          expect(engagement.period).not.toMatch(
            /January|February|March|April|May|June|July|August|September|October|November|December/u,
          );
        }
      }
    }
  });
});
