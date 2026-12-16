import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Container } from '@/components/ui';
import { getPostBySlug } from '@/data/blog';
import { formatDate } from '@/utils/format';
import { NotFoundPage } from './NotFoundPage';

/**
 * Article route.
 *
 * The body is plain text today. When the first real article lands, swap the
 * renderer for an MDX component import — the data shape in src/types already
 * carries a `body` field for exactly that.
 */
export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return <NotFoundPage resource="article" />;
  }

  return (
    <>
      <Seo
        title={post.title}
        description={post.description}
        path={`/blog/${post.slug}`}
        type="article"
      />

      <Container width="narrow">
        <article className="py-12 sm:py-16">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowLeft size={15} aria-hidden />
            All articles
          </Link>

          <header className="mt-8">
            <p className="font-mono text-xs text-fg-subtle">
              {formatDate(post.publishedAt, { day: 'numeric', month: 'long', year: 'numeric' })} ·{' '}
              {post.readingMinutes} min read
            </p>
            <h1 className="mt-3 text-h2 text-fg">{post.title}</h1>
            <p className="mt-3 text-lg leading-relaxed text-fg-muted">{post.description}</p>
            {post.tags.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-border-base bg-bg-subtle px-2 py-1 font-mono text-[11px] text-fg-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </header>

          <div className="my-8 rule-fade" />

          <div className="flex flex-col gap-5 text-[16px] leading-[1.8] text-fg-muted">
            {(post.body ?? '')
              .split('\n\n')
              .filter(Boolean)
              .map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
          </div>
        </article>
      </Container>
    </>
  );
}

export default BlogPostPage;
