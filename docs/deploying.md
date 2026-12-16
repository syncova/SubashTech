# Deploying

The site is a static bundle: HTML, CSS and JavaScript, with no server and no
database. `npm run build` produces `dist/`, which any static host will serve.

## Azure Static Web Apps — Free plan

The Free plan covers a personal portfolio comfortably: global CDN, managed TLS,
custom domains and a monthly bandwidth allowance. Check Azure's pricing page
for current limits — they change.

The workflow already exists at
`.github/workflows/azure-static-web-apps-white-sky-0146a9f00.yml` and builds
with the project's own toolchain (type check, tests, resume generation, build).

### Steps

1. Azure Portal → **Create a resource** → **Static Web App**.
2. Plan type: **Free**.
3. Source: **GitHub**, this repository, branch `Preview`.
4. Build presets: **Custom**
   - App location: `dist`
   - Api location: *(leave empty)*
   - Output location: *(leave empty)*
5. Azure writes a deployment token into the repository secrets. If the app
   already exists, the secret is
   `AZURE_STATIC_WEB_APPS_API_TOKEN_WHITE_SKY_0146A9F00`.
6. Set the repository **variables** (Settings → Secrets and variables →
   Actions → Variables). These are variables, not secrets — every `VITE_*`
   value is compiled into the public bundle:

   | Variable | Value |
   | --- | --- |
   | `VITE_SITE_URL` | **required** — your final URL, with no trailing slash |
   | `VITE_CONTACT_EMAIL` | `subashtech14@gmail.com` |
   | `VITE_CONTACT_PHONE` | `+916383059983` |
   | `VITE_GITHUB_USERNAME` | `Subashtech14` |

7. Push to `Preview`.

### Headers, caching and routing

All of it comes from `public/staticwebapp.config.json`, which ships to `dist`
during the build. That file carries the Content-Security-Policy, the other
security headers, the cache rules and the SPA fallback.

The CSP allow-lists the single inline script (the pre-paint theme switch) by
SHA-256 rather than enabling `'unsafe-inline'`. After changing that script:

```bash
npm run build
npm run csp:hash     # paste the printed value into script-src
```

CI fails the build if the two drift apart.

### Custom domain

Static Web Apps → Custom domains → add the domain and create the `CNAME` it
asks for (or an `ALIAS`/`A` record at the apex). TLS is issued automatically
and is included in the Free plan.

Afterwards set `VITE_SITE_URL` to the new domain. That one variable drives the
canonical tag, the Open Graph URL, `robots.txt` and every entry in
`sitemap.xml` — the last two are generated at build time by
`scripts/generate-seo.mjs`, so there is nothing else to edit and nothing that
can drift.

---

## Other static hosts

`dist/` works unchanged on Cloudflare Pages, Netlify and Vercel.

On **GitHub Pages**, two things differ: add a copy of `index.html` as
`404.html` so client-side routes resolve, and note that Pages cannot set
response headers — the security headers and CSP in
`public/staticwebapp.config.json` would not apply.

---

## The contact form needs nothing

It validates the message and hands it to the visitor's mail client as a
prepared `mailto:` draft addressed to you. No server, no database, no cost, and
nothing that can silently drop a message.

### If you later want it to post somewhere

The lightest route is one serverless function that forwards the message by
email. Static Web Apps' Free plan includes managed Azure Functions, so it stays
free and needs no database — a contact form's useful outcome is mail in your
inbox, not a row in a table.

1. Add `api/contact/index.js`, an HTTP-triggered Node function.
2. Re-apply the validation rules from `src/utils/validation.ts` server-side,
   and keep the honeypot check.
3. Send through a mail provider with a free tier. Put the API key in Static Web
   Apps → Configuration → Application settings, never in the repository.
4. Set `api_location: "api"` in the workflow and post to it from the form.
5. Add the origin to `connect-src` in the CSP, or the browser blocks it.

Roughly forty lines. Not built, because the mail-client handoff works and costs
nothing.

---

## Pre-deployment checklist

- [ ] `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` pass.
- [ ] `npm run resume:verify` passes.
- [ ] `npm run csp:hash` matches `script-src` in
      `public/staticwebapp.config.json`.
- [ ] `VITE_SITE_URL` is set to the real URL. Everything else follows from it.
- [ ] `.env` is not committed (`git check-ignore .env` prints the path).
- [ ] Certificate images are in `public/certificates/` if they should display.
