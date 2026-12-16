#!/usr/bin/env node
/**
 * Prints the CSP source hashes for every inline <script> in an HTML file.
 *
 * The Content-Security-Policy in public/staticwebapp.config.json allow-lists
 * the pre-paint theme script by hash rather than enabling 'unsafe-inline'.
 * Run this after changing that script and paste the result into script-src:
 *
 *   npm run build
 *   node scripts/csp-hash.mjs dist/index.html
 *
 * CI runs the same check and fails the build if the two drift apart.
 */
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const file = process.argv[2] ?? 'dist/index.html';
const html = await readFile(file, 'utf8');

// Inline scripts only: anything with a src attribute is covered by 'self'.
const pattern = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gu;
const hashes = [];

for (const match of html.matchAll(pattern)) {
  const body = match[1];
  if (!body.trim()) continue;
  // JSON-LD is data, not script, and needs no hash.
  if (/type\s*=\s*["']application\/ld\+json["']/u.test(match[0])) continue;
  hashes.push(`sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}`);
}

if (hashes.length === 0) {
  console.log(`No inline scripts found in ${file}.`);
  process.exit(0);
}

console.log(`Inline script hashes for ${file}:\n`);
for (const hash of hashes) console.log(`  '${hash}'`);
console.log(`\nscript-src 'self' ${hashes.map((hash) => `'${hash}'`).join(' ')}`);
