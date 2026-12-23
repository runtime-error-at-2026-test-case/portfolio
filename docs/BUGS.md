# Bug log

Format: **ID · severity · status** — what / cause / fix / how verified.

## Day 0 — 2 Dec 2026 (initial test pass)

Test method: production build at `/` and `BASE_PATH=/Portfolio`; `scripts/check-site.mjs` (links, assets,
metadata, headings, alt, canonical, sitemap); real-browser checks at 360/375/390/768/1024/1440 px
(horizontal-overflow sweep of all 10 pages), theme toggle + persistence, mobile menu, WCAG contrast
calculation for both palettes.

| ID | Sev | Status | Finding |
|----|-----|--------|---------|
| B-01 | High (env) | **Resolved 3 Dec 2026** — Node 24.22.3 installed via winget; `npm test` passes. `scripts/astro-local.mjs` kept only as a fallback if a stale shell still resolves the old Node. | Local Node 22.18.0 < Astro 7's required `>=22.23.4`: `npm run build` aborts. CI uses Node 24 so deploys are unaffected. **Fix:** upgrade Node (24 LTS recommended, matches `.nvmrc`/README). Added `engines` + `.nvmrc`; interim local workaround `node scripts/astro-local.mjs build`. |
| B-02 | Medium | Fixed | Hamburger bars sat at the top of the 36 px button (flex column without centring). Added `align-items/justify-content: center`. Verified: bars centred. |
| B-03 | Medium | Fixed | Mobile menu ignored **Esc** (WCAG 2.2 dismissibility) and stayed open when resizing to desktop. Added Esc handler returning focus to the toggle + media-query close. Verified in browser. |
| B-04 | Low | Fixed | "Research" nav item not highlighted on `/research/<slug>/`. Header now uses section-aware `isActive`; exact page keeps `aria-current="page"`, sections get `aria-current="true"`. |
| B-05 | Medium (SEO) | Fixed | `404.html` declared canonical `…/404/` and was indexable. Added `noindex` prop to `BaseLayout`; 404 passes it; no canonical emitted. |
| B-06 | Low (a11y) | Fixed | `/projects/` jumped h1 → h3 (cards are h3). Added visually-hidden `<h2>` + `.sr-only` utility. |
| B-07 | Medium (SEO) | Fixed | No sitemap/robots sitemap line (required by CLD §10); missing `og:url`, `og:site_name`, `twitter:card`. Added zero-dependency `sitemap.xml.ts` + `robots.txt.ts` (honour `SITE_URL`/`BASE_PATH`) and the meta tags. Removed `public/robots.txt` (replaced by generated one). |

### Findings queued (not bugs in existing code; scheduled in `docs/ROADMAP.md`)
- Spec deviations: Inter / Source Serif 4 not loaded (system/Georgia fallback used) → Day 2.
- Approved nav lists Publications and CV; neither exists yet → Day 1/2 (CV needs owner PDF).
- Header CTA says "Get in touch" where UIUX requires a prominent CV link → Day 2 (conditional on `cvPath`).
- Hero has no portrait slot (DSHW §5.1) → Day 2 (needs owner photo).
- HFDS sections absent: Awards, Gallery, News, Publications (hidden until verified data) → Day 1/3.
- Software projects (SRS §3.6) not separated from Research; `/projects/` currently lists research items → Day 3.
- Research detail pages lack FR-04 structure → Day 5.
- Contact: email/GitHub/LinkedIn/Scholar empty → owner input.
- Footer lacks profile links → Day 3.

## Decisions
- Test tooling lives in `scripts/` (zero dependencies). `npm test` = build + checks.

- **Day 2 decision (3 Dec 2026):** added runtime-free dependencies `@fontsource-variable/inter` and `@fontsource-variable/source-serif-4` (free, self-hosted woff2, no network at runtime) per ROADMAP Day 2 / UIUX typography. Loaded via new `src/styles/fonts.css`, which only overrides `--serif`/`--sans` after `global.css` (frozen file untouched).
- **Day 2 note:** portrait is 766×743 px (spec asks ≥ 1200 px); fine at the displayed ≤ 300 px but a larger original would be sharper on high-DPI screens.

## Day 4 a11y pass — 7 Dec 2026
| ID | Sev | Status | Finding |
|----|-----|--------|---------|
| B-08 | Low (a11y) | Fixed | WCAG 2.2 SC 2.5.8: standalone text links were 16–23 px tall (footer links, `.link-arrow`, `.read-link`, research `.back`, 404 `.home-link`, hero Contact, desktop nav, header CV). **Cause:** inline text links with no minimum height. **Fix:** additive `src/styles/a11y.css` (`inline-flex; min-height: 24px`), imported from `fonts.css`. No existing rule or value changed. **Verified:** in-browser measurement at 360/1440 px found no standalone target under 24 px; build + checks pass at both bases; screenshot shows no visual change. |

- **Day 4 decision:** a11y checks are a regex-based static subset (zero dependencies), not axe-core, so the zero-new-dependency rule holds. Contrast was already verified on Day 0 and the palette is unchanged.

## Day 6–7 — 18 Dec 2026
| ID | Sev | Status | Finding |
|----|-----|--------|---------|
| B-09 | Low (print) | Fixed (own Day 6 code) | Printed external-link URL sat beside the link and ran past the page edge. **Cause:** `a11y.css` makes some links `inline-flex`, so `::after` became a flex item. **Fix:** in `print.css` only, `main a[href^="http"] { display: inline }`. **Verified:** print rules simulated at A4 width: URL wraps under the link, 0 overflow. |
| B-10 | High (env) | Resolved 18 Dec 2026 | New Windows PC: no Node.js, and the build failed with `Cannot find native binding … satteri` because `vcruntime140.dll` was missing. **Fix:** `winget install OpenJS.NodeJS.LTS` (26.x) and `winget install Microsoft.VCRedist.2015+.x64`. Documented in README. |
| B-11 | High (deploy) | **Resolved (observed 18 Dec 2026, phase-2 Day 1):** live `/` and CV link both return 200 | Live URL returns "There isn't a GitHub Pages site here" for every path (incl. CV). The single workflow run (7 Dec) succeeded, so Pages has since been disabled or unpublished. **Fix:** Settings → Pages → Source: GitHub Actions, then re-run "Deploy to GitHub Pages". |

- **Day 6 decision:** no new dependencies. OG derivative uses `sharp` (already installed with Astro) via `scripts/make-og.mjs`; JSON-LD and preload are plain Astro.
- **Day 6 decision:** JSON-LD only on the home page (Person + WebSite); other pages are not people/organisations. Fields come only from verified data files.
- **Open for owner approval:** `twitter:card` → `summary_large_image` (one value in frozen `BaseLayout`) so X/Twitter shows the 1200×630 image large rather than as a small square.

## Owner certificates — 18 Dec 2026
| ID | Sev | Status | Finding |
|----|-----|--------|---------|
| B-12 | Low | Fixed 18 Dec 2026 | Home Awards always rendered a link with fixed text "Source: RUET CSE news", so any award without a public web source would get an empty/wrong link. **Fix:** link shown only when `url` is set, label from `sourceLabel` (defaults to the old text, so the existing entry renders identically); otherwise "Verified: Certificate". **Verified:** build + checks, visual check. |

## Phase 2, Day 5 — 22 Dec 2026
| ID | Sev | Status | Finding |
|----|-----|--------|---------|
| B-13 | Low (visual) | Fixed 22 Dec 2026 | "Contributions" and "Links" lists on research detail pages had no bullet markers, so items ran together. Not visible earlier because no page had this data. **Cause:** the global reset removes list styles. **Fix:** `list-style: disc` added to the existing `.rd ul` rule in `ResearchDetailSections.astro` (one property; not a frozen file). **Verified:** computed style is `disc` on both pages at 360/768/1440 px, light and dark; screenshot; build + checks at both bases. |

## Owner request — 23 Dec 2026
| ID | Sev | Status | Finding |
|----|-----|--------|---------|
| B-14 | Low (visual) | Fixed 23 Dec 2026 | Software project links showed two arrows ("Repository ↗ ↗"). Not visible earlier because no project had a link. **Cause:** `.link-arrow` already adds an arrow, and `SoftwareProjectList.astro` added another. **Fix:** removed the extra arrow from the component. **Verified:** build + checks at both bases, built page. |
