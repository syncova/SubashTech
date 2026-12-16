# Resume PDFs

**These files are generated — do not edit them by hand.**

```bash
npm run resume:build    # writes the three PDFs here
npm run resume:verify   # extracts the text and checks it parses
```

`npm run build` runs `resume:build` first, so a deploy always carries
freshly generated files.

| File                           | Variant                     |
| ------------------------------ | --------------------------- |
| `subash-m-mobile-security.pdf` | Mobile Platform & Security   |
| `subash-m-ai-engineering.pdf`  | Agentic AI / AI Engineering  |
| `subash-m-digital-banking.pdf` | Temenos / Digital Banking    |

## Changing the content

Edit [`scripts/resume/resume-content.mjs`](../../scripts/resume/resume-content.mjs).
It is the single source of truth for all three variants: they reorder and
reselect the same verified material for different role families, and never
state different facts.

Each engagement's `select` is a list of `[bullet group, how many to take]`, so
the density of each variant is explicit. `resume:verify` fails the build if a
variant drifts outside 6–11 experience bullets.

Paths are declared in [`src/data/resumes.ts`](../../src/data/resumes.ts); the
site probes each one at runtime and only offers a download when the file exists.

## Still missing

No education section appears, because no education details have been supplied.
Add them to `resume-content.mjs` once confirmed — an ATS commonly looks for an
`EDUCATION` heading.
