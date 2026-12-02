# Approved baseline (frozen)

Baseline = the skeleton commit `a473fe1` **plus the Day-0 bug fixes** logged in `docs/BUGS.md`
(2–3 Dec 2026). The design/architecture documents (UIUX v1.0, DSHW-001, HFDS-001, SAD v1.1, CLD v1.0)
are approved.

**Frozen — do not rewrite; extend additively only:**

- `src/styles/global.css` (tokens, layout primitives) — add new rules/tokens; never change existing values
- `src/layouts/BaseLayout.astro` — theme bootstrap, menu/theme scripts, SEO head
- `src/components/Header.astro`, `Footer.astro`, `ProjectCard.astro`, `SectionHeading.astro`
- `src/utils/urls.ts` (`sitePath`) — all internal links must keep using it or `BASE_URL`
- `src/data/profile.ts` — existing exports and their shapes (new optional fields allowed)
- Existing pages: `index`, `about`, `experience`, `contact`, `404`, `projects/index`,
  `research/index`, `research/[slug]` — their existing markup/copy stays; add sections around it
- `astro.config.mjs`, `.github/workflows/deploy.yml`, `tsconfig.json`
- Colour palette and the approved Academic + Modern Hybrid look (light & dark)

**Allowed without asking:** new files; new optional props/fields; new sections on pages;
new CSS rules; scripts and docs; fixes logged as bugs (smallest possible edit).

**Needs the owner's approval first:** changing any approved copy, palette, route, navigation
order, architecture, or adding a runtime dependency.

An item is added to this list when the owner says it's approved, or at the end of each day when its
QA passes and it has no open bug in `docs/BUGS.md`.
