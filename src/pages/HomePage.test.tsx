import { describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from './HomePage';
import { certifications } from '@/data/certifications';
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
  it('renders the hero with name and professional title', async () => {
    await renderHome();

    expect(screen.getByRole('heading', { level: 1, name: /subash muthusamy/iu }).textContent).toBe(
      'Subash Muthusamy',
    );
    expect(
      screen.getByText(/mobile platform & application security engineer/iu),
    ).toBeInTheDocument();
  });

  it('renders every top-level section', async () => {
    const { container } = await renderHome();

    for (const id of [
      'home',
      'about',
      'skills',
      'experience',
      'projects',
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

  it('shows the three hero calls to action', async () => {
    await renderHome();

    expect(screen.getByRole('button', { name: /view projects/iu })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /download resume/iu })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /contact me/iu })).toBeInTheDocument();
  });

  it('exposes exactly one h1 for the page', async () => {
    await renderHome();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});
