#!/usr/bin/env node
/**
 * Verifies the generated resumes are real, machine-readable documents.
 *
 *   npm run resume:verify
 *
 * Extracts the text an ATS parser would see and asserts the required sections
 * and contact details are present. A resume that cannot be parsed is worse
 * than no resume, so this runs in CI alongside the build.
 */
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { variants } from './resume-content.mjs';

const dir = resolve(dirname(fileURLToPath(import.meta.url)), '../../public/resume');

/**
 * WinAnsiEncoding differs from Latin-1 in 0x80-0x9F, which is exactly where the
 * typographic characters live. Decoding those bytes as Latin-1 turns en dashes,
 * em dashes and curly quotes into invisible control codes, which looks like the
 * PDF dropped them when it did not.
 */
const WIN_ANSI_HIGH = {
  0x91: '\u2018', 0x92: '\u2019', 0x93: '\u201c', 0x94: '\u201d',
  0x95: '\u2022', 0x96: '\u2013', 0x97: '\u2014', 0x85: '\u2026',
};

function decodeWinAnsi(bytes) {
  let out = '';
  for (const byte of bytes) {
    out += WIN_ANSI_HIGH[byte] ?? String.fromCharCode(byte);
  }
  return out;
}

/** Text per content stream, in page order — one entry per page. */
function extractPages(buffer) {
  const pages = [];
  const marker = Buffer.from('stream');
  let index = 0;

  while ((index = buffer.indexOf(marker, index)) !== -1) {
    let start = index + marker.length;
    if (buffer[start] === 0x0d) start += 1;
    if (buffer[start] === 0x0a) start += 1;
    const endMarker = Buffer.from('endstream');
    const end = buffer.indexOf(endMarker, start);
    if (end === -1) break;

    let body;
    try {
      body = inflateSync(buffer.subarray(start, end)).toString('latin1');
    } catch {
      index = end + endMarker.length;
      continue;
    }

    const out = [];
    // Hex strings: <48656c6c6f>
    for (const m of body.matchAll(/<([0-9A-Fa-f\s]+)>/g)) {
      const hex = m[1].replace(/\s+/g, '');
      if (hex.length % 2 !== 0) continue;
      out.push(decodeWinAnsi(Buffer.from(hex, 'hex')));
    }
    // Literal strings: (Hello)
    for (const m of body.matchAll(/\((?:\\.|[^\\()])*\)/g)) {
      out.push(m[0].slice(1, -1).replace(/\\([()\\])/g, '$1'));
    }
    pages.push(out.join('').replace(/\s+/g, ' '));

    // Past the whole "endstream" token: "endstream" itself contains "stream",
    // so advancing only to `end` re-matches inside it and skips the next page.
    index = end + endMarker.length;
  }

  return pages;
}

/** Page objects declared in the document catalogue. */
function countPages(buffer) {
  return (buffer.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
}

const required = [
  'Subash Muthusamy',
  '\u2014', // em dash: confirms WinAnsi typographic characters encoded correctly
  'subashtech14@gmail.com',
  '63830',
  'PROFESSIONAL SUMMARY',
  'TECHNICAL SKILLS',
  'PROFESSIONAL EXPERIENCE',
  'SELECTED PROJECTS',
  'CERTIFICATIONS',
  'Aspire Systems',
  'Temenos',
];

/** Claims that must never appear: unverified or fabricated content. */
const forbidden = ['lorem', 'placeholder', 'TODO', 'XXX', '[METRIC', 'Lorem Ipsum'];

const files = readdirSync(dir).filter((f) => f.endsWith('.pdf'));
if (files.length === 0) {
  console.error('No resume PDFs found. Run `npm run resume:build` first.');
  process.exit(1);
}

let failed = 0;

for (const file of files.sort()) {
  const buffer = readFileSync(resolve(dir, file));
  const pages = extractPages(buffer);
  const text = pages.join(' ');
  const declaredPages = countPages(buffer);
  const problems = [];

  // A blank page is invisible to a text check but obvious to a reader, and it
  // is what an overflowing footer produces.
  const blank = pages.filter((page) => page.trim().length < 20).length;
  if (blank > 0) problems.push(`${blank} blank page(s)`);

  // A trailing page holding a fraction of a page of content reads worse than a
  // dense single page. Roughly 3,600 characters fill a page at this type size.
  if (pages.length > 1) {
    const last = pages[pages.length - 1].trim().length;
    if (last < 1400) {
      problems.push(`final page only ${last} chars — trim content to fit one page`);
    }
  }
  if (declaredPages !== pages.length) {
    problems.push(`${declaredPages} pages declared but ${pages.length} content streams`);
  }
  if (declaredPages > 2) problems.push(`${declaredPages} pages — the stated ceiling is 2`);

  if (!buffer.subarray(0, 5).toString().startsWith('%PDF-')) problems.push('not a PDF');
  if (text.length < 1200) problems.push(`only ${text.length} characters of text (image-only PDF?)`);

  // Counted from the content module: in extracted text a bullet hyphen is
  // indistinguishable from the one in "Objective-C".
  const variant = Object.values(variants).find((v) => v.file === file);
  const bullets = (variant?.engagements ?? []).reduce(
    (total, engagement) => total + engagement.select.reduce((n, [, count]) => n + count, 0),
    0,
  );
  if (bullets > 11) problems.push(`${bullets} experience bullets — denser than the 6-9 target`);
  if (bullets < 6) problems.push(`${bullets} experience bullets — too thin`);

  for (const probe of required) {
    if (!text.includes(probe)) problems.push(`missing "${probe}"`);
  }
  for (const probe of forbidden) {
    if (text.toLowerCase().includes(probe.toLowerCase())) problems.push(`contains "${probe}"`);
  }

  const status = problems.length === 0 ? 'PASS' : 'FAIL';
  console.log(
    `${status}  ${file}  (${declaredPages} page${declaredPages > 1 ? 's' : ''}, ` +
      `${(buffer.length / 1024).toFixed(1)} KB, ${text.length} chars)`,
  );
  for (const problem of problems) console.log(`        ${problem}`);
  if (problems.length > 0) failed += 1;
}

console.log(failed === 0 ? '\nAll resumes are parseable and complete.' : `\n${failed} resume(s) failed.`);
process.exit(failed === 0 ? 0 : 1);
