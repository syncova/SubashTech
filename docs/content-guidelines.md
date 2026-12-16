# Content guidelines

This portfolio makes claims a technical interviewer can check. These rules keep
it that way, and `src/data/content.test.ts` enforces the parts that can be
enforced mechanically — a future edit that invents a credential or quietly
promotes in-progress work to "completed" fails CI rather than shipping.

## The rules

1. **Only verified facts.** If something has not been confirmed — a
   designation, an assignment date, a metric — it is omitted, not approximated.
2. **Status is never flattering.** `completed`, `in-progress`, `planned` and
   `learning` mean what they say. Nothing planned is presented as shipped.
3. **No invented numbers.** No agent counts, user counts, performance figures,
   repository statistics or contribution graphs. GitHub stars and forks render
   only as the API returns them. The figures strip on the landing page counts
   real artifacts, each naming the work it comes from.
4. **No invented credentials.** No certificate IDs, issue dates, expiry dates
   or scores. Each certification links to its own page on
   `credentials.temenos.com`, so verification resolves to the issuer.
5. **No fabricated artefacts.** No placeholder PDFs, no invented articles. A
   missing file is shown as missing. The writing section stays off the landing
   page until a real article exists.
6. **Skills are labelled by kind of experience**, never by percentage. The four
   levels are defined in `src/data/skills.ts` and shown in a legend.
7. **Client confidentiality.** Project names are published at Subash's request,
   but no internal identifiers, file paths, vulnerability details, audit
   findings or security bypass techniques appear anywhere.
8. **Security framing.** "Worked towards OWASP MASVS-L2 alignment", "mapped
   controls", "identified gaps" — never "certified", "compliant" or "audited".
9. **Periods given as a duration stay durations.** Where only "about a year"
   was confirmed, the timeline says that rather than inventing a start month.

## Where each thing lives

| Content | File |
| ------- | ---- |
| Name, title, intro, contact, social links, SEO | `src/data/profile.ts` |
| About narrative, capabilities, quick facts | `src/data/about.ts` |
| Skills and experience levels | `src/data/skills.ts` |
| Career timeline and project engagements | `src/data/experience.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Certifications and credential links | `src/data/certifications.ts` |
| Discipline showcase cards | `src/data/disciplines.ts` |
| GitHub repository notes | `src/data/repositories.ts` |
| Resume variant paths | `src/data/resumes.ts` |
| Resume PDF content | `scripts/resume/resume-content.mjs` |
| Blog posts and planned topics | `src/data/blog.ts` |
| Navigation | `src/data/navigation.ts` |

## Common tasks

**Add a certificate image**

1. Save it as `public/certificates/<certification-id>.png`.
2. Set `imageUrl: '/certificates/<certification-id>.png'` on that entry in
   `src/data/certifications.ts`.

**Change what a resume says**

Edit `scripts/resume/resume-content.mjs` — the single source for all three
variants, which reorder and reselect the same verified material and never state
different facts. Each engagement's `select` is a list of
`[bullet group, how many to take]`, so density is explicit. Then:

```bash
npm run resume:build && npm run resume:verify
```

`resume:verify` fails if a required section is missing, if placeholder text
appears, if a page is blank, if the document runs past two pages, or if a
variant drifts outside 6–11 experience bullets.

**Publish a blog article**

Add an entry to `blogPosts` in `src/data/blog.ts` with a real `publishedAt`.
The `/blog` route, its index and the landing-page section all switch out of
their empty states automatically — the section is hidden only while the array
is empty. For MDX, add `@mdx-js/rollup` to the Vite plugins and import the
compiled component in `src/pages/BlogPostPage.tsx` in place of the paragraph
split.

**Promote a project to completed**

Change `status` and remove or rewrite `statusNote`, then check the case study's
closing section still reads truthfully — a content test asserts that a
`completed` project does not carry in-progress language.

**Add a technology**

Add it to the right category in `src/data/skills.ts` with an honest level. The
technology rail and the discipline showcase both read from that file, so
neither can list something the skills section does not claim; tests enforce it.

## Still to confirm

Deliberately absent until verified:

- Official designation at Aspire Systems (currently "Analyst — Banking &
  Financial Services").
- Malaysia on-site assignment dates.
- **Education.** There is no education section on the site and no `EDUCATION`
  heading in the resumes, because none has been supplied. ATS parsers commonly
  look for one.
- Certificate images.
- **Which application shipped the Scandit integration.** The original brief
  describes five Scandit XCFrameworks integrated and delivered; a later note
  describes Scandit as a planned migration. Both readings are currently present
  in different places and one of them needs correcting.
- Any measurable achievement worth stating. Where a number would strengthen a
  bullet, obtain the real value rather than estimating it.
