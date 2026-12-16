import type { BlogPost, BlogTopic } from '@/types';

/**
 * Published articles.
 *
 * Intentionally empty. Nothing has been published yet, and inventing articles
 * would be fabrication. Adding a real one is a single entry here plus a
 * Markdown/MDX body in src/content/blog/<slug>.md — see docs/content-guidelines.md.
 */
export const blogPosts: readonly BlogPost[] = [];

/** Subject areas the blog is being built around. Presented as planned, not published. */
export const blogTopics: readonly BlogTopic[] = [
  {
    area: 'Mobile Platform',
    topics: [
      'React Native architecture',
      'Android internals',
      'iOS native engineering',
      'JNI and XCFramework integration',
    ],
  },
  {
    area: 'Application Security',
    topics: ['C/C++ mobile security', 'OWASP MASVS in practice', 'Runtime integrity verification'],
  },
  {
    area: 'Digital Banking',
    topics: [
      'Temenos Quantum and Infinity',
      'Digital banking architecture',
      'Banking API integration',
    ],
  },
  {
    area: 'AI Engineering',
    topics: ['LangGraph and Agentic AI', 'RAG architecture', 'Local LLM workflows'],
  },
  {
    area: 'Backend & Data',
    topics: [
      'Enterprise Java and Spring Boot',
      'Databricks and data engineering',
      'Distributed systems',
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
