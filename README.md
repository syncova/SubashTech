# Subash M — Engineering Portfolio

Personal engineering portfolio for **Subash Muthusamy** — Mobile Platform &
Application Security Engineer · Full Stack Engineer · Agentic AI Engineer.

A static single-page application. No server, no database, no secrets — which
is also why it hosts free and has almost no attack surface.

[Deploying](docs/deploying.md) · [Content rules](docs/content-guidelines.md)

---

## Stack

| Layer | Technology |
| ----- | ---------- |
| App | React 19, TypeScript (strict), Vite 6, Tailwind CSS 4, Framer Motion, Lucide, React Router 7 |
| Tooling | Vitest, Testing Library, ESLint (with `jsx-a11y`), Prettier, pdfkit |
| CI/CD | GitHub Actions → Azure Static Web Apps |

There is deliberately no backend. The contact form hands its message to the
visitor's mail client, GitHub data is read from the public API in the browser,
and all other content is compiled into the bundle. A NestJS and PostgreSQL
contact API existed earlier and was removed: nothing depended on it, and a
database holding a handful of messages a year is cost and maintenance for no
gain. [docs/deploying.md](docs/deploying.md) sketches the ~40-line serverless
function to add if the form should ever post somewhere.

---

## How it is put together

There is no server and no database. The browser loads a static bundle, calls
GitHub's public API for the repository list, and hands contact messages to the
visitor's own mail client. That is the whole runtime.

Two consequences worth stating plainly:

- **No secrets exist to leak.** Everything the bundle holds is public by
  definition — there is no credential, token or connection string anywhere.
- **No attack surface to defend.** There is no endpoint to rate-limit, no input
  that reaches a database, no session to hijack.

Content lives in typed modules under `src/data/`, so it changes with a deploy
rather than between requests — and, more usefully, it is reviewable in a pull
request, which is where accuracy problems actually get caught. The types in
`src/types/` are separate from the data, so a collection could move to an HTTP
source later without component code changing.

The dependency rule is one-directional: `data` and `utils` import nothing from
`components`, `services` know nothing about React, and `components/ui` knows
nothing about the domain.

---

## Testing

```bash
npm test              # 67 tests across 13 files
npm run test:watch
```

Beyond the usual component and utility coverage, three groups are worth
knowing about:

- **Content integrity** (`src/data/content.test.ts`) encodes the accuracy rules
  this portfolio promises: exactly ten distinct certifications each linking to
  the issuer, a declared status and case study for every project, every skill
  labelled with an experience level, and no fabricated articles.
- **Source-of-truth checks** assert the technology rail and the discipline
  showcase can only list technologies that `src/data/skills.ts` actually
  contains, and that the figures strip counts real artifacts.
- **Resume verification** (`npm run resume:verify`) extracts the text an ATS
  would read from each generated PDF and fails on a missing section,
  placeholder text, a blank page, a third page, or a variant that drifts
  outside 6–11 experience bullets.

Not covered: end-to-end tests, an accessibility gate, and visual regression.
Nothing in the repository is built but unexercised — the Docker and Nginx
setup was removed because it described a server the site is never deployed
behind.

---

## Design

The direction is an instrument panel rather than a brochure: precise hairlines,
a cool slate neutral biased toward the accent, one confident azure used only for
emphasis, and semantic colour (verified / active / study) kept strictly separate
from it so status never competes with brand.

- **Type** — Archivo for display, Public Sans for body, IBM Plex Mono for
  technical labels. Figures are `tabular-nums` wherever they are compared.
- **Depth** — three card treatments, not one rounded rectangle reused
  everywhere: `surface` (lit top edge), `quiet` (recedes) and `feature` (accent
  rail). Elevation comes from the `--elev-*` tokens, which swap per theme.
- **Texture** — a fixed 3–6% grain layer stops large dark fills from banding.
- **Motion** — entrance only, and every animated surface consults
  `prefers-reduced-motion` and renders statically rather than animating faster.
  The hero backdrop stops entirely; the technology marquee halts on hover and on
  keyboard focus, which is both an affordance and what WCAG 2.2.2 requires of
  moving content, and each item jumps to its group in the skills section.
- **Rhythm** — numbered section markers (`01`–`09`) that encode real position,
  hairline dividers on section boundaries, and a bento About grid so cell size
  tracks content weight.

All design tokens live in one place: `src/styles/index.css`.

---

## Quick start

Requires Node 20.11+ (22 recommended).

```bash
git clone https://github.com/Subashtech14/<this-repo>.git
cd My_Portfolio

cp .env.example .env     # every value is optional; see "Configuration"
npm install
npm run dev              # http://localhost:5173
```

That is the whole setup. No database, no API keys, no services to start.

### Checking the production build

```bash
npm run build
npm run preview   # http://localhost:4173
```

---

## Commands

| Command | Purpose |
| ------- | ------- |
| `npm run dev` | Dev server with HMR |
| `npm run build` | Type check, then production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | ESLint, including `jsx-a11y` |
| `npm run typecheck` | `tsc -b`, strict mode |
| `npm test` | Vitest (29 tests) |
| `npm run test:watch` | Vitest in watch mode |
| `npm run resume:build` | Generate the three resume PDFs into `public/resume/` |
| `npm run resume:verify` | Extract the PDF text and assert it parses and is complete |
| `npm run seo:build` | Regenerate `robots.txt` and `sitemap.xml` from `VITE_SITE_URL` |
| `npm run csp:hash` | Print the CSP hash of the built inline script |
| `npm run format` | Prettier |

---

## Configuration

Every `VITE_*` value is **compiled into the public bundle**. Nothing secret
belongs in the root `.env`.

| Variable | Default | Effect |
| -------- | ------- | ------ |
| `VITE_SITE_URL` | `https://subashm.dev` | Canonical tag, Open Graph URL, `robots.txt` and `sitemap.xml`. Set this to your real URL before deploying. |
| `VITE_CONTACT_EMAIL` | `subashtech14@gmail.com` | Set to an empty string to hide every email affordance |
| `VITE_CONTACT_PHONE` | `+916383059983` | E.164 form, used for `tel:` links. Empty string removes the phone row |
| `VITE_GITHUB_USERNAME` | `Subashtech14` | Profile queried for public repositories |

That is the complete configuration surface. Nothing secret belongs here,
because everything in this table ships to the browser.

---

## Project structure

```
src/
  components/      Reusable presentational components
    ui/            Design-system primitives (Button, Card, Badge, Section…)
  sections/        One module per landing-page section
  pages/           Route entries, each owning its SEO metadata
  layouts/         App shell: header, footer, skip link, scroll behaviour
  hooks/           Theme, reduced motion, scroll spy, GitHub, resume probe
  services/        Network I/O and its error taxonomy (no React)
  data/            All content, as typed modules (no component imports)
  types/           Shared domain types
  utils/           Pure helpers
  styles/          Design tokens and base layer
  test/            Vitest setup

scripts/
  resume/          Resume PDF generation and verification
  csp-hash.mjs     Prints the CSP hash of the built inline script

public/
  staticwebapp.config.json   Security headers, CSP, caching, SPA fallback
  resume/          Generated PDFs (not hand-edited)
  certificates/    Certificate images, when supplied

docs/
  deploying.md             Azure Static Web Apps, step by step
  content-guidelines.md    The accuracy rules, partly enforced by tests
```

The dependency rule is one-directional: `data` and `utils` import nothing from
`components`, `services` know nothing about React, and `components/ui` knows
nothing about the domain.

---

## Editing content

All content lives in `src/data/`. No component has to be touched to update it.

| To change | Edit |
| --------- | ---- |
| Name, title, intro, links | `src/data/profile.ts` |
| About narrative | `src/data/about.ts` |
| Skills | `src/data/skills.ts` |
| Experience | `src/data/experience.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Certifications | `src/data/certifications.ts` |
| Resume variants (paths) | `src/data/resumes.ts` |
| Resume content (PDF text) | `scripts/resume/resume-content.mjs` |
| GitHub repository notes | `src/data/repositories.ts` |
| Blog posts | `src/data/blog.ts` |

**Resume PDFs:** generated, not hand-maintained. Content lives in
[`scripts/resume/resume-content.mjs`](scripts/resume/resume-content.mjs) and
`npm run build` regenerates all three variants, so a deploy can never ship a
stale file. `npm run resume:verify` extracts the text an ATS would read and
fails if a required section is missing, if placeholder text crept in, or if a
variant drifts outside the 6–11 experience-bullet target. The site still probes
each path at runtime, so a missing file is reported as missing.

**Certificate images:** `public/certificates/<certification-id>.png`, then set
`imageUrl` on that entry.

Read [docs/content-guidelines.md](docs/content-guidelines.md) before editing.
The accuracy rules there are partly enforced by `src/data/content.test.ts`,
which fails CI if a fabricated credential or a mislabelled status is added.

---

## Accuracy

This portfolio is built so that every claim on it survives a technical
interview:

- Skills are labelled by **kind of experience** — production, hands-on, working
  exposure, learning — not by a percentage no one can substantiate.
- Project statuses are honest. Nothing in progress is shown as complete.
- The ten Temenos certifications appear as ten individual cards with official
  titles reproduced exactly, each linking to its own credential page on
  `credentials.temenos.com` — verification resolves to the issuer, not to this
  site. Issue dates and credential numbers are not restated here, because the
  issuer's page is the authority on those.
- Project engagements carry the period that was actually confirmed. Where only a
  duration was given, the timeline shows a duration rather than an invented date
  range, and a test enforces that.
- No fabricated metrics, repository statistics or contribution graphs. GitHub
  stars and forks render only as the API returns them.
- No fabricated articles, and no placeholder resume files.
- No client names, internal project identifiers or security findings.

---

## Security

Full detail is below; the short version is that a static bundle has very
little to defend:

- No secret in the frontend bundle. The GitHub integration is unauthenticated by
  design, because a token in a static bundle is a published token.
- Content-Security-Policy with **no `'unsafe-inline'` for scripts** — the one
  inline script is allow-listed by SHA-256, and CI fails if the hash drifts.
- The contact form transmits nothing: it composes a `mailto:` draft for the
  visitor's own mail client. A test asserts a submission never produces a
  network request.
- A honeypot and a time-to-submit check deter automated form-fillers, both
  returning the same acknowledgement a real submission gets.
- No secrets exist to leak: everything the bundle holds is public by design.
- Security headers and the CSP ship in `public/staticwebapp.config.json`, so
  they apply on the host the site is actually deployed to.

### Note on this repository's history

The previous version of this project committed a `.env` file containing EmailJS
service, template and public keys. `.env` is now git-ignored, but the values
remain in git history. They should be rotated in the EmailJS dashboard, and the
file untracked:

```bash
git rm --cached .env
```

---

## Accessibility

- Semantic landmarks, exactly one `h1` per route, headings in order.
- Skip-to-content link, visible focus rings on every interactive element.
- All controls labelled; filter groups use `role="group"` with `aria-pressed`.
- Live regions announce filter results and form submission state.
- `prefers-reduced-motion` renders content statically rather than animating
  faster. The decorative hero backdrop is `aria-hidden` and stops entirely.
- Colour contrast is measured, not assumed: the three-step text ramp
  (`--fg`, `--fg-muted`, `--fg-subtle`) clears WCAG AA 4.5:1 against the page,
  card and subtle backgrounds in both themes, and every status colour clears
  3:1. Status is never conveyed by colour alone — each pill carries a label.

No automated accessibility gate runs in CI yet. `@axe-core/playwright` or a
Lighthouse budget would enforce what is currently verified by hand and by
jsdom assertions.

---

## License

All rights reserved. The content — biography, experience, project case studies
and certifications — is personal and not licensed for reuse.
