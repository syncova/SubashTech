import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Seo } from '@/components/Seo';
import {
  About,
  Certifications,
  Contact,
  Delivery,
  Experience,
  GitHubSection,
  Hero,
  Highlights,
  Philosophy,
  Projects,
  Resume,
  Skills,
  Standards,
} from '@/sections';

/**
 * Sections are guarded individually: a failure in the GitHub integration, for
 * example, must not take the rest of the page down with it.
 *
 * The writing section is intentionally absent until the first article exists —
 * an empty panel on a landing page reads as neglect, and inventing articles to
 * fill it is not an option. Its route (/blog) and data stay in place, so adding
 * an entry to src/data/blog.ts brings it back here.
 */
export function HomePage() {
  return (
    <>
      <Seo path="/" />

      <ErrorBoundary area="hero">
        <Hero />
      </ErrorBoundary>

      <ErrorBoundary area="figures strip">
        <Highlights />
      </ErrorBoundary>

      <ErrorBoundary area="about section">
        <About />
      </ErrorBoundary>

      <ErrorBoundary area="engineering philosophy section">
        <Philosophy />
      </ErrorBoundary>

      <ErrorBoundary area="skills section">
        <Skills />
      </ErrorBoundary>

      <ErrorBoundary area="experience section">
        <Experience />
      </ErrorBoundary>

      <ErrorBoundary area="projects section">
        <Projects />
      </ErrorBoundary>

      <ErrorBoundary area="delivery section">
        <Delivery />
      </ErrorBoundary>

      <ErrorBoundary area="engineering standards section">
        <Standards />
      </ErrorBoundary>

      <ErrorBoundary area="certifications section">
        <Certifications />
      </ErrorBoundary>

      <ErrorBoundary area="resume section">
        <Resume />
      </ErrorBoundary>

      <ErrorBoundary area="GitHub section">
        <GitHubSection />
      </ErrorBoundary>

      <ErrorBoundary area="contact section">
        <Contact />
      </ErrorBoundary>
    </>
  );
}

export default HomePage;
