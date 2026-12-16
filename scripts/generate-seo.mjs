#!/usr/bin/env node
/**
 * Generates robots.txt and sitemap.xml from VITE_SITE_URL.
 *
 * These used to be hand-written files carrying a hardcoded domain, which meant
 * deploying to a different host shipped canonical URLs and a sitemap pointing
 * somewhere else — the kind of mistake that is invisible locally and costly in
 * search results. Generating them removes the possibility of drift.
 *
 * Project routes are read from src/data/projects.ts, so the sitemap always
 * lists the projects that actually exist.
 *
 *   npm run seo:build   (runs as part of npm run build)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const siteUrl = (process.env.VITE_SITE_URL || 'https://subashm.dev').replace(/\/+$/u, '');

// Slugs come straight from the data module rather than a parallel list.
const projectsSource = readFileSync(resolve(root, 'src/data/projects.ts'), 'utf8');
const slugs = [...projectsSource.matchAll(/^\s{4}slug: '([a-z0-9-]+)',$/gmu)].map((m) => m[1]);

if (slugs.length === 0) {
  console.error('No project slugs found in src/data/projects.ts — refusing to write an empty sitemap.');
  process.exit(1);
}

const routes = [
  { path: '/', priority: '1.0', changefreq: 'monthly' },
  { path: '/projects', priority: '0.8', changefreq: 'monthly' },
  ...slugs.map((slug) => ({ path: `/projects/${slug}`, priority: '0.7' })),
  { path: '/blog', priority: '0.5', changefreq: 'monthly' },
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => {
    const parts = [`<loc>${siteUrl}${route.path}</loc>`];
    if (route.changefreq) parts.push(`<changefreq>${route.changefreq}</changefreq>`);
    parts.push(`<priority>${route.priority}</priority>`);
    return `  <url>${parts.join('')}</url>`;
  })
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

writeFileSync(resolve(root, 'public/sitemap.xml'), sitemap, 'utf8');
writeFileSync(resolve(root, 'public/robots.txt'), robots, 'utf8');

console.log(`SEO files generated for ${siteUrl}`);
console.log(`  sitemap.xml  ${routes.length} routes (${slugs.length} projects)`);
console.log('  robots.txt');
