import { Link } from 'react-router-dom';
import { ArrowRight, PenLine } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Card, EmptyState, Section, SectionHeading } from '@/components/ui';
import { blogPosts, blogTopics } from '@/data/blog';
import { formatDate } from '@/utils/format';

/**
 * Technical writing.
 *
 * With no articles published, this renders the planned subject areas and an
 * explicit empty state. Inventing article titles to fill the grid would be
 * fabrication, so the section says plainly that nothing is published yet.
 */
export function Writing() {
  const hasPosts = blogPosts.length > 0;

  return (
    <Section id="writing" width="wide">
      <SectionHeading
        id="writing"
        index="08"
        eyebrow="Technical Writing"
        title="Notes from the stack"
        description="Writing on mobile platform engineering, native application security, digital banking architecture and agentic AI — the areas where the work is deep enough to be worth explaining."
      />

      {hasPosts ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.05} className="h-full [&>*]:h-full">
              <Card interactive className="group flex h-full flex-col p-5">
                <p className="font-mono text-xs text-fg-subtle">
                  {formatDate(post.publishedAt, {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}{' '}
                  · {post.readingMinutes} min read
                </p>
                <h3 className="mt-3 text-[15px] font-semibold text-fg">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="before:absolute before:inset-0 before:content-['']"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">
                  {post.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                  Read
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Card>
            </Reveal>
          ))}
        </div>
      ) : (
        <>
          <EmptyState
            icon="file-text"
            title="No articles published yet"
            description="The first articles are being written. Rather than listing placeholder titles, the planned subject areas are below — each one drawn from work described elsewhere on this site."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {blogTopics.map((group, index) => (
              <Reveal key={group.area} delay={index * 0.04} className="h-full [&>*]:h-full">
                <Card className="h-full p-5">
                  <h3 className="inline-flex items-center gap-2 text-[15px] font-semibold text-fg">
                    <PenLine size={15} className="text-accent" aria-hidden />
                    {group.area}
                  </h3>
                  <ul className="mt-3 flex flex-col gap-2">
                    {group.topics.map((topic) => (
                      <li key={topic} className="flex gap-2.5 text-sm text-fg-muted">
                        <span
                          className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-fg-subtle"
                          aria-hidden
                        />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
