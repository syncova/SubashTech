import { Link } from 'react-router-dom';
import { Reveal } from '@/components/Reveal';
import { Seo } from '@/components/Seo';
import { Card, Container, EmptyState } from '@/components/ui';
import { blogPosts, blogTopics } from '@/data/blog';
import { formatDate } from '@/utils/format';

export function BlogPage() {
  return (
    <>
      <Seo
        title="Writing"
        description="Technical writing on mobile platform engineering, application security, digital banking architecture and agentic AI."
        path="/blog"
      />

      <Container width="wide">
        <div className="py-12 sm:py-16">
          <header className="mb-12 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Writing
            </span>
            <h1 className="mt-3 text-h2 text-fg">Technical articles</h1>
            <p className="mt-3 text-base leading-relaxed text-fg-muted">
              Long-form notes on the engineering described across this site.
            </p>
          </header>

          {blogPosts.length === 0 ? (
            <>
              <EmptyState
                icon="file-text"
                title="No articles published yet"
                description="Articles will appear here once written. The planned subject areas are listed below."
              />
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {blogTopics.map((group, index) => (
                  <Reveal key={group.area} as="li" delay={index * 0.04} className="h-full">
                    <Card className="h-full p-5">
                      <h2 className="text-[15px] font-semibold text-fg">{group.area}</h2>
                      <ul className="mt-3 flex flex-col gap-2">
                        {group.topics.map((topic) => (
                          <li key={topic} className="text-sm text-fg-muted">
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </Reveal>
                ))}
              </ul>
            </>
          ) : (
            <ul className="flex flex-col gap-3">
              {blogPosts.map((post, index) => (
                <Reveal key={post.slug} as="li" delay={Math.min(index * 0.04, 0.2)}>
                  <Card interactive className="p-5">
                    <p className="font-mono text-xs text-fg-subtle">
                      {formatDate(post.publishedAt, {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}{' '}
                      · {post.readingMinutes} min read
                    </p>
                    <h2 className="mt-2 text-lg font-semibold text-fg">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="before:absolute before:inset-0 before:content-['']"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{post.description}</p>
                  </Card>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </>
  );
}

export default BlogPage;
