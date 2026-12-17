# Mashiyat Zahir Sudha — Academic Portfolio

A research-focused academic portfolio built with Astro, TypeScript, and Tailwind CSS. Astro generates static HTML at build time; the published site has no application server, database, visitor accounts, or contact-form service.

## Requirements

- Node.js 22.23.4 or newer (Astro 7). Node 24 is used in CI (`.nvmrc`); Node 26 LTS also works.
- npm
- **Windows only:** the Microsoft Visual C++ runtime (`winget install Microsoft.VCRedist.2015+.x64`).
  Without it the build stops with `Cannot find native binding … satteri`.

## Local development

```sh
npm ci
npm run dev          # http://localhost:4321
```

## Build and test

```sh
npm test             # production build + static QA checks (links, metadata, a11y, SEO, JSON-LD)
npm run preview      # serve dist/ with Astro
node scripts/serve-dist.mjs   # serve dist/ like GitHub Pages (incl. 404.html) on http://localhost:4322
```

The static site is written to `dist/`. To test the project-site base path the way CI builds it:

```sh
SITE_URL=https://example.github.io BASE_PATH=/portfolio npm run build
node scripts/check-site.mjs --base=/portfolio
```

## Publish with GitHub Pages

1. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
2. Push to the `main` or `master` branch (or run the workflow manually from the **Actions** tab). The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
3. Open the site URL shown in the workflow's *deploy* step and check the home page, the CV link and one research page.

The workflow selects the correct base path for a user site (`owner.github.io`) or a project site (`owner.github.io/repository`).

## Updating content

All content lives in typed files under `src/data/`. Sections stay hidden until they have verified data — nothing is invented.

| What | File |
|------|------|
| Name, intro, email, GitHub/LinkedIn/Scholar, CV path | `src/data/profile.ts` |
| Research projects (cards) | `src/data/profile.ts` → `projects` |
| Research detail pages (problem, method, results…) | `src/data/research-details.ts` — results show only with `verified: true` |
| Publications / manuscripts (with status) | `src/data/publications.ts` |
| Awards | `src/data/awards.ts` |
| Experience and education | `src/data/profile.ts` |
| CV PDF | `public/cv/` (path set in `profile.cvPath`) |
| Portrait | `public/images/portrait.jpg` |
| Social preview image | `public/images/og.jpg` → run `node scripts/make-og.mjs` to regenerate `og-1200x630.jpg` |

The full list of items still needed from the owner is in `docs/INPUTS-NEEDED.md`. Draft research metrics from the requirements are **not** published until confirmed.

## Project docs

- `docs/ROADMAP.md` — build plan and working rules
- `docs/APPROVED.md` — frozen baseline (extend additively only)
- `docs/PROGRESS.md` — session log and the SRS §9 acceptance table
- `docs/BUGS.md` — bug log and decisions
- `docs/INPUTS-NEEDED.md` — owner checklist

## SEO and sharing

Every page has a title, description, canonical URL, Open Graph tags and a 1200×630 preview image. The home page carries Person + WebSite JSON-LD built only from the verified data files. `sitemap.xml` and `robots.txt` are generated with the correct base path.

## Performance and capacity

- Pages are pre-rendered to static HTML; requests do not invoke a runtime application server or database.
- Client JavaScript is limited to the theme toggle and mobile menu.
- Fonts (self-hosted, Latin subsets preloaded) and profile imagery are not fetched from third-party services.
- A print stylesheet gives a clean light-palette copy of any page.

This architecture is designed to serve a large concurrent audience efficiently. GitHub Pages documents a soft 100 GB monthly bandwidth limit and says rate limits may apply. A source-code build cannot guarantee 1,000 simultaneous users; validate against the live host before relying on that traffic target.
