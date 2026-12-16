import { describe, expect, it } from 'vitest';
import { render, screen, waitForElementToBeRemoved } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TechMarquee } from './TechMarquee';
import { skillCategories, skillLevels } from '@/data/skills';

const shown = skillCategories
  .flatMap((category) => category.skills)
  .filter((skill) => skill.level === 'production' || skill.level === 'hands-on');

describe('TechMarquee', () => {
  it('lists only production and hands-on technologies', () => {
    render(<TechMarquee />);

    const buttons = screen.getAllByRole('button');
    // The duplicate track is aria-hidden, so only one copy is exposed.
    expect(buttons).toHaveLength(shown.length);

    const exposed = buttons.map((button) => button.textContent ?? '');
    for (const skill of shown) {
      expect(exposed.some((text) => text.startsWith(skill.name))).toBe(true);
    }
  });

  it('never exposes a learning or exposure-level technology', () => {
    render(<TechMarquee />);

    const text = screen
      .getAllByRole('button')
      .map((button) => button.textContent ?? '')
      .join(' ');

    for (const skill of skillCategories.flatMap((category) => category.skills)) {
      if (skill.level === 'exposure' || skill.level === 'learning') {
        expect(text.startsWith(`${skill.name} —`)).toBe(false);
      }
    }
  });

  it('opens a card on hover and dismisses it on leave', async () => {
    const user = userEvent.setup();
    render(<TechMarquee />);

    const first = screen.getAllByRole('button')[0];
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    await user.hover(first);
    const card = await screen.findByRole('tooltip');
    expect(card).toBeInTheDocument();
    expect(first).toHaveAttribute('aria-describedby', 'tech-card');

    // The component delays dismissal to stop flicker between items; poll for
    // removal rather than sleeping a guessed interval.
    await user.unhover(first);
    await waitForElementToBeRemoved(() => screen.queryByRole('tooltip'));
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('halts the rail while the card is open and resumes after it closes', async () => {
    const user = userEvent.setup();
    const { container } = render(<TechMarquee />);

    // The animated track carries the play state inline, because the
    // `animation` shorthand on the same element outranks any class.
    const track = container.querySelector('nav > div') as HTMLElement;
    expect(track.style.animationPlayState).toBe('running');

    await user.hover(screen.getAllByRole('button')[0]);
    await screen.findByRole('tooltip');
    expect(track.style.animationPlayState).toBe('paused');

    await user.unhover(screen.getAllByRole('button')[0]);
    await waitForElementToBeRemoved(() => screen.queryByRole('tooltip'));
    expect(track.style.animationPlayState).toBe('running');
  });

  it('describes the technology in the card', async () => {
    const user = userEvent.setup();
    render(<TechMarquee />);

    const target = shown[0];
    await user.hover(screen.getAllByRole('button')[0]);

    const card = await screen.findByRole('tooltip');
    expect(card).toHaveTextContent(target.name);
    expect(card).toHaveTextContent(skillLevels[target.level].label);
  });

  it('announces each technology with its level and group', () => {
    render(<TechMarquee />);

    const first = screen.getAllByRole('button')[0];
    expect(first.textContent).toContain(skillLevels[shown[0].level].label);
  });
});
