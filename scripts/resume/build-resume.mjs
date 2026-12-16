#!/usr/bin/env node
/**
 * Builds the three resume PDFs into public/resume/.
 *
 *   npm run resume:build
 *
 * ATS constraints this renderer deliberately respects:
 *   - a single text column, so reading order matches visual order
 *   - real embedded text, never an image of text
 *   - standard section headings a parser recognises
 *   - no tables, no multi-column blocks, no graphics, no skill bars
 *   - Helvetica, one of the base-14 fonts every PDF reader resolves
 *
 * Within those limits the typography does the work: a measured type scale, a
 * rule under each section heading, hanging-indent bullets that align, and one
 * restrained ink colour for headings against a softer grey for body copy.
 *
 * Content comes from resume-content.mjs, which is the single source of truth.
 */
import PDFDocument from 'pdfkit';
import { createWriteStream, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { baseRole, certifications, contact, variants } from './resume-content.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, '../../public/resume');

/* ---- Design tokens ------------------------------------------------------ */

// Tightened so each variant lands on a single page: a second page holding a
// quarter of a page of content reads worse than a dense first one, and the
// brief prefers one page.
const PAGE = { size: 'A4', margins: { top: 42, bottom: 46, left: 46, right: 46 } };

const INK = '#0d1117'; // headings and names
const BODY = '#3d4450'; // running text
const SOFT = '#6b7280'; // meta lines
const RULE = '#d4d8de';
const ACCENT = '#1f3a8a'; // one restrained accent, used on rules and the role

const T = {
  name: 21,
  headline: 10.2,
  meta: 8.3,
  section: 7.9,
  role: 10.3,
  sub: 9.2,
  body: 8.85,
  small: 8,
};

const LEAD = 1.17; // body line gap multiplier

function build(variantKey) {
  const variant = variants[variantKey];
  const doc = new PDFDocument({ ...PAGE, autoFirstPage: true, bufferPages: true });

  doc.info.Title = `${contact.name} — ${variant.headline}`;
  doc.info.Author = contact.name;
  doc.info.Subject = variant.headline;
  doc.info.Keywords = variant.skills.map(([, list]) => list).join(', ');

  const L = doc.page.margins.left;
  const W = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const floor = () => doc.page.height - doc.page.margins.bottom;

  const space = (n) => {
    doc.y += n;
  };

  const hairline = (color = RULE, weight = 0.7) => {
    doc.save().strokeColor(color).lineWidth(weight);
    doc.moveTo(L, doc.y).lineTo(L + W, doc.y).stroke().restore();
  };

  /** Keeps a heading with at least a couple of lines of its own content. */
  const keepTogether = (needed) => {
    if (doc.y + needed > floor()) doc.addPage();
  };

  const section = (title, reserve = 52) => {
    keepTogether(reserve);
    space(7.5);
    doc
      .font('Helvetica-Bold')
      .fontSize(T.section)
      .fillColor(ACCENT)
      .text(title.toUpperCase(), L, doc.y, { width: W, characterSpacing: 1.1 });
    space(3);
    hairline(ACCENT, 0.85);
    space(6);
  };

  /** Hanging indent: the marker sits in the gutter, text wraps flush. */
  const bullet = (text) => {
    const indent = 10.5;
    keepTogether(24);
    const top = doc.y;
    doc.font('Helvetica').fontSize(T.body).fillColor(SOFT).text('\u2022', L + 1, top, {
      width: indent,
      lineBreak: false,
    });
    doc.fillColor(BODY).text(text, L + indent, top, {
      width: W - indent,
      align: 'left',
      lineGap: T.body * (LEAD - 1),
    });
    space(2.3);
  };

  /* ---- Header ---------------------------------------------------------- */

  doc
    .font('Helvetica-Bold')
    .fontSize(T.name)
    .fillColor(INK)
    .text(contact.name, L, doc.y, { width: W, characterSpacing: -0.35 });
  space(2);
  doc
    .font('Helvetica')
    .fontSize(T.headline)
    .fillColor(ACCENT)
    .text(variant.headline, L, doc.y, { width: W, characterSpacing: 0.1 });
  space(5.5);

  // One plain run so a parser reads the details in order.
  doc
    .font('Helvetica')
    .fontSize(T.meta)
    .fillColor(SOFT)
    .text(
      [contact.email, contact.phone, contact.linkedin, contact.github].join('   \u2022   '),
      L,
      doc.y,
      { width: W },
    );
  space(6.5);
  hairline(INK, 1);

  /* ---- Summary --------------------------------------------------------- */

  section('Professional Summary');
  doc.font('Helvetica').fontSize(T.body).fillColor(BODY);
  for (const line of variant.summary) {
    doc.text(line, L, doc.y, { width: W, lineGap: T.body * (LEAD - 1) });
    space(1.8);
  }

  /* ---- Skills ---------------------------------------------------------- */

  section('Technical Skills');
  for (const [label, list] of variant.skills) {
    keepTogether(26);
    doc
      .font('Helvetica-Bold')
      .fontSize(T.body)
      .fillColor(INK)
      .text(`${label}  `, L, doc.y, { continued: true, width: W });
    doc
      .font('Helvetica')
      .fillColor(BODY)
      .text(list, { width: W, lineGap: T.body * (LEAD - 1) });
    space(2.4);
  }

  /* ---- Experience ------------------------------------------------------ */

  section('Professional Experience');

  keepTogether(64);
  doc
    .font('Helvetica-Bold')
    .fontSize(T.role)
    .fillColor(INK)
    .text(baseRole.employer, L, doc.y, { width: W, continued: true });
  doc
    .font('Helvetica')
    .fontSize(T.sub)
    .fillColor(ACCENT)
    .text(`   ${baseRole.role}`, { width: W });
  space(1.5);
  doc
    .font('Helvetica')
    .fontSize(T.small)
    .fillColor(SOFT)
    .text(`${baseRole.period}   \u2022   ${baseRole.location}`, L, doc.y, { width: W });
  space(6.5);

  for (const [i, engagement] of variant.engagements.entries()) {
    keepTogether(66);
    if (i > 0) space(3.5);

    doc
      .font('Helvetica-Bold')
      .fontSize(T.sub)
      .fillColor(INK)
      .text(engagement.project, L, doc.y, { width: W, continued: true });
    doc
      .font('Helvetica-Oblique')
      .fontSize(T.small)
      .fillColor(SOFT)
      .text(`   ${engagement.period}`, { width: W });
    space(3.5);

    for (const [group, count] of engagement.select) {
      for (const line of (engagement.bullets[group] ?? []).slice(0, count)) bullet(line);
    }
  }

  /* ---- Projects -------------------------------------------------------- */

  section('Selected Projects');
  for (const [i, project] of variant.projects.entries()) {
    keepTogether(64);
    if (i > 0) space(3.5);

    doc
      .font('Helvetica-Bold')
      .fontSize(T.sub)
      .fillColor(INK)
      .text(project.name, L, doc.y, { width: W, continued: true });
    doc
      .font('Helvetica')
      .fontSize(T.small)
      .fillColor(SOFT)
      .text(`   \u2014  ${project.status}`, { width: W });
    space(2);
    doc
      .font('Helvetica-Oblique')
      .fontSize(T.small)
      .fillColor(SOFT)
      .text(project.tech, L, doc.y, { width: W });
    space(3.5);
    for (const line of project.lines) bullet(line);
  }

  /* ---- Certifications -------------------------------------------------- */

  // This block is the last on the page and the most compressible, so it is
  // auto-fitted: the largest type size that still fits the remaining space
  // wins. That stops a two-line overflow from creating a near-empty second
  // page, without ever abbreviating an official certificate title.
  const certLine = certifications.join('  \u00b7  ');
  const certLead = `${certifications.length} Temenos certifications`;
  const certTail = `   verifiable at ${contact.credentials}`;

  const measure = (size) => {
    doc.font('Helvetica-Bold').fontSize(T.body);
    const leadHeight = doc.heightOfString(certLead + certTail, { width: W });
    doc.font('Helvetica').fontSize(size);
    const listHeight = doc.heightOfString(certLine, { width: W, lineGap: 1.1 });
    // space + heading + rule gap + lead line + gap + list
    return 7.5 + 11 + 10 + leadHeight + 3.5 + listHeight;
  };

  let certSize = 7.5;
  for (const candidate of [7.5, 7.2, 6.9, 6.6, 6.3]) {
    certSize = candidate;
    if (doc.y + measure(candidate) <= floor()) break;
  }

  section('Certifications', 28);
  doc
    .font('Helvetica-Bold')
    .fontSize(T.body)
    .fillColor(INK)
    .text(certLead, L, doc.y, { width: W, continued: true });
  doc.font('Helvetica').fillColor(SOFT).text(certTail, { width: W });
  space(3.5);
  // Plain separated text: an ATS parses this far more reliably than a
  // two-column list, and the exact official titles are preserved.
  doc
    .font('Helvetica')
    .fontSize(certSize)
    .fillColor(BODY)
    .text(certLine, L, doc.y, { width: W, lineGap: 1.1 });

  /* ---- Footer ---------------------------------------------------------- */

  const range = doc.bufferedPageRange();
  if (range.count > 1) {
    for (let i = 0; i < range.count; i += 1) {
      doc.switchToPage(range.start + i);

      // The footer sits below the bottom margin. pdfkit treats any text that
      // does not fit inside the margins as an overflow and appends a fresh
      // page for it — which is how a two-page resume silently became six with
      // four blanks. Dropping the bottom margin for the write prevents that;
      // it is restored immediately afterwards.
      const savedBottom = doc.page.margins.bottom;
      doc.page.margins.bottom = 0;

      const y = doc.page.height - savedBottom + 18;
      doc.save().strokeColor(RULE).lineWidth(0.6)
        .moveTo(L, y - 8).lineTo(L + W, y - 8).stroke().restore();
      doc
        .font('Helvetica')
        .fontSize(7.6)
        .fillColor(SOFT)
        .text(contact.name, L, y, { width: W / 2, lineBreak: false });
      doc
        .font('Helvetica')
        .fontSize(7.6)
        .fillColor(SOFT)
        .text(`Page ${i + 1} of ${range.count}`, L + W / 2, y, {
          width: W / 2,
          align: 'right',
          lineBreak: false,
        });

      doc.page.margins.bottom = savedBottom;
    }
  }

  // Must be read before end(): end() flushes the buffered pages and the range
  // collapses to zero.
  const finalCount = doc.bufferedPageRange().count;

  mkdirSync(outDir, { recursive: true });
  const target = resolve(outDir, variant.file);
  const stream = createWriteStream(target);
  doc.pipe(stream);
  doc.end();

  return new Promise((done, fail) => {
    stream.on('finish', () => done({ file: variant.file, pages: finalCount }));
    stream.on('error', fail);
  });
}

const results = [];
for (const key of Object.keys(variants)) {
  results.push(await build(key));
}

console.log('Resumes written to public/resume/\n');
for (const r of results) console.log(`  ${r.file}  (${r.pages} page${r.pages > 1 ? 's' : ''})`);
