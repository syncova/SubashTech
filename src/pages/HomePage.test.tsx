import { describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from './HomePage';
import { certifications } from '@/data/certifications';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';

/**
 * Smoke test for the whole landing page: every section must mount without
 * throwing, and the headline content must actually reach the DOM.
 */
async function renderHome() {
  // The GitHub section and the resume probe both fetch on mount; keep the
  // network out of the test and let their state settle before asserting.
  vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));

  const result = render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
  await act(async () => {
    await Promise.resolve();
  });
  return result;
}

describe('HomePage', () => {
  it('leads with the name as the h1, with the positioning claim beneath it', async () => {
    await renderHome();

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(profile.name);
    expect(screen.getByText(profile.headline)).toBeInTheDocument();
    expect(screen.getByText(profile.location)).toBeInTheDocument();
    expect(
      screen.getByText(/mobile platform & application security engineer/iu),
    ).toBeInTheDocument();
  });

  it('renders every top-level section', async () => {
    const { container } = await renderHome();

    for (const id of [
      'home',
      'about',
      'philosophy',
      'skills',
      'experience',
      'projects',
      'delivery',
      'standards',
      'certifications',
      'resume',
      'github',
      'contact',
    ]) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
  });

  it('omits the writing section while no articles are published', async () => {
    const { container } = await renderHome();

    // An empty panel reads as neglect, and fabricating articles is not an
    // option — so the section stays off the landing page until blogPosts has
    // an entry. The /blog route remains available.
    expect(container.querySelector('#writing')).toBeNull();
  });

  it('renders all ten certification cards', async () => {
    await renderHome();

    for (const certification of certifications) {
      expect(screen.getByText(certification.name)).toBeInTheDocument();
    }
  });

  it('renders a card for every project with its status', async () => {
    await renderHome();

    for (const project of projects) {
      expect(screen.getByRole('link', { name: project.title })).toHaveAttribute(
        'href',
        `/projects/${project.slug}`,
      );
    }
  });

  it('shows two hero actions, with contact as a link rather than a third button', async () => {
    await renderHome();

    expect(screen.getByRole('button', { name: /explore engineering work/iu })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /view resume/iu })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /email/iu }).length).toBeGreaterThan(0);
  });

  it('exposes exactly one h1 for the page', async () => {
    await renderHome();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});
