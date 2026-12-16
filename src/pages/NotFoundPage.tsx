import { ArrowLeft } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { ButtonLink, Container } from '@/components/ui';

export function NotFoundPage({ resource = 'page' }: { resource?: string }) {
  return (
    <>
      <Seo title="Not found" path="/404" noIndex />
      <Container width="narrow">
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">404</p>
          <h1 className="text-h2 text-fg">This {resource} does not exist</h1>
          <p className="max-w-md text-base leading-relaxed text-fg-muted">
            The address may be mistyped, or the {resource} may have been renamed. Everything
            published is reachable from the home page.
          </p>
          <ButtonLink href="/" variant="secondary" className="mt-2">
            <ArrowLeft size={16} aria-hidden />
            Back to home
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}

export default NotFoundPage;
