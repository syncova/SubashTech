import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SkillShowcase } from './SkillShowcase';

/**
 * Auto-rotation is switched off for these tests. With a 2s interval the panel
 * would change underneath an assertion, which is a test-harness race rather
 * than a defect in the component.
 */
const renderShowcase = () => render(<SkillShowcase autoPlay={false} />);
import { disciplines, technologiesFor } from '@/data/disciplines';
import { skillCategories } from '@/data/skills';

describe('SkillShowcase', () => {
  it('exposes one tab per discipline with the first selected', () => {
    renderShowcase();

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(disciplines.length);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { name: disciplines[0].title })).toBeInTheDocument();
  });

  it('switches the panel when another tab is chosen', async () => {
    const user = userEvent.setup();
    renderShowcase();

    const target = disciplines[2];
    await user.click(screen.getByRole('tab', { name: target.title }));

    expect(await screen.findByRole('heading', { name: target.title })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: target.title })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  it('moves to the next card with the right arrow key', async () => {
    const user = userEvent.setup();
    renderShowcase();

    screen.getByRole('tab', { name: disciplines[0].title }).focus();
    await user.keyboard('{ArrowRight}');

    expect(await screen.findByRole('heading', { name: disciplines[1].title })).toBeInTheDocument();
  });

  it('wraps backwards from the first card to the last', async () => {
    const user = userEvent.setup();
    renderShowcase();

    screen.getByRole('tab', { name: disciplines[0].title }).focus();
    await user.keyboard('{ArrowLeft}');

    const last = disciplines[disciplines.length - 1];
    expect(await screen.findByRole('heading', { name: last.title })).toBeInTheDocument();
  });

  it('jumps to the last card with End and back with Home', async () => {
    const user = userEvent.setup();
    renderShowcase();

    screen.getByRole('tab', { name: disciplines[0].title }).focus();
    await user.keyboard('{End}');
    const last = disciplines[disciplines.length - 1];
    expect(await screen.findByRole('heading', { name: last.title })).toBeInTheDocument();

    await user.keyboard('{Home}');
    expect(await screen.findByRole('heading', { name: disciplines[0].title })).toBeInTheDocument();
  });

  it('keeps only the selected tab in the tab order', () => {
    renderShowcase();

    const tabs = screen.getAllByRole('tab');
    expect(tabs[0]).toHaveAttribute('tabindex', '0');
    for (const tab of tabs.slice(1)) {
      expect(tab).toHaveAttribute('tabindex', '-1');
    }
  });
});

describe('discipline data integrity', () => {
  it('only lists technologies that the skills data actually contains', () => {
    const known = new Set(
      skillCategories.flatMap((category) => category.skills.map((skill) => skill.name)),
    );

    for (const discipline of disciplines) {
      const technologies = technologiesFor(discipline);
      expect(technologies.length).toBeGreaterThan(0);
      for (const technology of technologies) {
        expect(known.has(technology)).toBe(true);
      }
    }
  });

  it('points every discipline at real skill categories', () => {
    const ids = new Set(skillCategories.map((category) => category.id));
    for (const discipline of disciplines) {
      for (const source of discipline.sourceCategories) {
        expect(ids.has(source)).toBe(true);
      }
    }
  });

  it('gives every discipline rows, figures and a unique id', () => {
    const ids = disciplines.map((discipline) => discipline.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const discipline of disciplines) {
      expect(discipline.rows.length).toBeGreaterThan(0);
      expect(discipline.figures).toHaveLength(3);
      expect(discipline.rows.filter((row) => row.lead)).toHaveLength(1);
    }
  });
});
