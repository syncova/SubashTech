import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProjectDetailPage } from './ProjectDetailPage';
import { projects } from '@/data/projects';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('ProjectDetailPage', () => {
  it('renders a case study for every project', () => {
    for (const project of projects) {
      const { unmount } = renderAt(`/projects/${project.slug}`);

      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(project.title);
      expect(screen.getByText('Overview')).toBeInTheDocument();
      // Every capability listed on the card must appear on the detail page.
      for (const feature of project.features) {
        expect(screen.getByText(feature)).toBeInTheDocument();
      }

      unmount();
    }
  });

  it('renders the security framework architecture layers in order', () => {
    const project = projects.find((item) => item.slug === 'native-mobile-security-framework');
    expect(project?.architecture).toBeDefined();

    renderAt('/projects/native-mobile-security-framework');

    const figure = screen.getByRole('figure');
    const names = Array.from(figure.querySelectorAll('li > div > p:first-child')).map(
      (node) => node.textContent,
    );
    expect(names).toEqual(project?.architecture?.map((layer) => layer.name));
  });

  it('shows a not-found state for an unknown slug', () => {
    renderAt('/projects/does-not-exist');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/does not exist/iu);
  });

  it('states the real status of in-progress work in the page header', () => {
    // "In progress" also appears on the related-project cards, so each
    // assertion is scoped to the project's own header.
    const { container, unmount } = renderAt('/projects/enterprise-agentic-ai-platform');
    const header = container.querySelector('header');
    expect(header).not.toBeNull();
    expect(within(header as HTMLElement).getByText('In progress')).toBeInTheDocument();
    unmount();

    const completed = renderAt('/projects/delivery-dashboard');
    const completedHeader = completed.container.querySelector('header');
    expect(within(completedHeader as HTMLElement).getByText('Completed')).toBeInTheDocument();
  });
});
