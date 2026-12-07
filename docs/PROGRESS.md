# Progress log

## Day 0 — 2 Dec 2026 (setup, test, debug)
- Read all 7 design/requirements PDFs; mapped skeleton against SRS/UIUX/HFDS/CLD.
- Built and tested at `/` and `/Portfolio` bases; added `scripts/check-site.mjs` (static QA), `scripts/astro-local.mjs`, `scripts/serve-dist.mjs`.
- Found and fixed 6 bugs + 1 SEO gap (B-02…B-07). B-01 (local Node version) needs owner action.
- Browser-verified: no horizontal overflow on any of 10 pages at 360–1440 px; theme toggle + persistence; menu + Esc; palette passes WCAG AA in both themes.
- Created roadmap, frozen-baseline ledger, bug log, owner-inputs checklist.
- **Next:** Day 1 (3 Dec, 05:00) — data layer + navigation.

## Day 1 — 3 Dec 2026 (data layer + navigation) — automated run
- **Done:** `src/data/types.ts` (Publication, SocialLink), `publications.ts` (empty until owner verifies; status labels), `social.ts` (derived from `profile`, blanks dropped), `projects.ts` / `experience.ts` (typed re-export entry points; `profile.ts` untouched). New `/publications/` page with truthful empty state + populated-list layout. Header: added Publications link; CV link added only when `profile.cvPath` is set (additive edit to frozen Header). Home Publications section remains hidden (no verified entries).
- **Verified:** build at `/` and `/Portfolio` (11 pages), `check-site.mjs` both bases pass; browser at 360 px + 1024 px: no horizontal overflow, mobile menu opens, theme toggle works, `aria-current="page"` on Publications. Sitemap includes `/publications/`.
- **Bugs found:** none.
- **Decision:** nav order is Home, About, Research, Publications, Journey, Projects, [CV], Contact — UIUX §4 lists Home/Research/Publications/Projects/CV/Contact, but existing About/Journey items are approved and kept; reordering/removing needs owner approval.
- **Deferred:** header "Get in touch" → CV button swap and hero CV button (Day 2, needs `cvPath`); 1440 px / 768 px light+dark sweep to be repeated in Day 4 a11y pass.
- **Blocked on owner:** all items in `docs/INPUTS-NEEDED.md` (no portrait, CV PDF, or publication data present yet).
- **Next:** Day 2 — fonts + hero portrait slot.

## Day 2 — 3 Dec 2026 (pulled forward at owner's request)
- **Done:** self-hosted Inter + Source Serif 4 (`fonts.css`); `HeroPortrait.astro` slot in hero right column (300 px desktop, 140 px mobile; renders only if `public/images/portrait.jpg` exists); header CTA becomes "Download CV" and hero gets a "Download CV" button once `profile.cvPath` is set (otherwise unchanged).
- **Verified:** builds at `/` and `/Portfolio`, `check-site.mjs` both bases pass; browser: fonts load, portrait renders, no overflow at 360 px, desktop OK in dark.
- **Bug found+fixed (own code):** first portrait check used `import.meta.url`, which resolved wrongly in the bundle → switched to `process.cwd()`.
- **Blocked on owner:** CV PDF (`public/cv/Mashiyat-Zahir-Sudha-CV.pdf` + set `cvPath`), larger portrait optional.
- **Next:** Day 3 — Awards/Gallery/News/Software projects/Skills regroup.

## Owner upload — 3 Dec 2026 (CV + OG image)
- **CV:** `public/cv/mashiyat_zahir_sudha-resume.pdf` received; `profile.cvPath` set. CV now appears in the nav (desktop + mobile), header CTA ("Download CV") and hero button. Verified: link resolves at `/` and `/Portfolio/`, PDF copied to `dist/cv/`, both check-site runs pass.
- **OG image:** `public/images/og.jpg` is 3462×3674 px, 3.4 MB (spec 1200×630) — social crawlers would crop/reject it, so **not wired**; scheduled for Day 6 (derive a 1200×630 optimised copy or owner supplies one).
- **Not done:** contact email/GitHub/LinkedIn not read from the CV — tell me which to publish.

## Awards — 3 Dec 2026 (pulled forward from Day 3, owner-supplied source)
- **Source verified** (RUET CSE news page, 20 Apr 2025): Team NOVELTY, Honorable Mention at the first National AI-Art-A-Thon (Bangladesh Computer Council + ICT Division), 16–17 Apr 2025, Dhaka; final round of 20 of 1,600+ registered teams. Project content/theme and venue are not stated, so not published.
- **Done:** `awards.ts` (+ `Award`/`NewsItem` types), empty `news.ts`; Awards section on home (hidden when list empty, links to the source). News section not yet rendered (no items). Builds + checks pass at both bases; 360 px no overflow.
- **Still Day 3:** Gallery, News render, Software projects, Skills regroup, CP links (need owner data).

## Day 5 — 7 Dec 2026 (research detail pages, FR-04) — automated run
- **Done:** optional `ResearchDetail` types (+ figure/table/result/link) in `types.ts`; new `src/data/research-details.ts` (all three slugs present, **empty** — no facts invented); new `ResearchDetailSections.astro` rendering problem, motivation, contributions, dataset, preprocessing, method, setup, metrics, figures, results, tables, limitations, future work, links — each only when present. Results render only with `results.verified: true`. Wired additively into `research/[slug].astro` (one import + one line; existing markup untouched).
- **Verified:** temporary fixture build — full data renders, unverified results hidden, verified results shown, no wrapper when empty; fixture removed. Real builds at `/` and `/Portfolio` (11 pages) and `check-site.mjs` both bases pass.
- **Not done:** browser-pane visual check at 360/1440 px (time box; empty state adds no DOM, so existing pages are unchanged). Do in Day 6/7 sweep.
- **Bugs found:** none.
- **Deferred (from Day 3):** Gallery, News render, Software projects, Skills regroup, CP links — need owner data (INPUTS #3, 8, 12). Day 4 a11y pass not yet run; do next.
- **Blocked on owner:** per-project facts/figures/captions and metric confirmation (INPUTS #4, #9) to populate `research-details.ts`.
- **Next:** Day 4 a11y pass (missed) then Day 6 SEO/perf (OG image needs 1200×630 derivative).

## Day 4 (missed) — 7 Dec 2026, second automated run (started 05:58, outside the 05:00 window; kept to 20 min)
- **Context:** Day 5 was already completed by the earlier run today, so this run did the missed Day 4 accessibility pass.
- **Done:** `scripts/check-site.mjs` now has static WCAG 2.2 AA rules: exactly one `<main>`, header/footer landmarks, labelled `<nav>` when several, skip link (warn), unique ids, aria-controls/labelledby/describedby reference real ids, links and buttons have accessible names, labelled form controls, no positive tabindex, viewport zoom not blocked, vague link text (warn), aria-current present (warn). A negative fixture triggered every rule; the real site passes all of them with zero warnings.
- **Target size (SC 2.5.8):** new `src/styles/a11y.css` (imported from `fonts.css`; no frozen file touched) gives standalone text links a hit area at least 24 px tall: `.link-arrow`, `.read-link`, `.back`, `.home-link`, footer links, hero-meta link, desktop nav links, header CV link. Before the fix these were 16–23 px. `.link-arrow` gets `gap: .25em` to keep the space before the ↗ arrow.
- **Manual keyboard check (360 px, dark):** tab order is skip link → wordmark → theme toggle → menu → content. Focus outline is 2.4 px solid accent. Menu opens, **Esc** closes it and returns focus to the toggle. Theme toggle works at 1440 px. `prefers-reduced-motion` and `:focus-visible` rules are present.
- **Verified:** builds at `/` and `/Portfolio`, and `check-site.mjs` passes on both. Browser at 360 and 1440 px, light and dark, on home, about, contact, publications, projects, the ResSE-U-Net page (Day 5 detail page, empty-data state) and 404: no horizontal overflow, and no standalone target under 24 px after the fix.
- **Bugs found+fixed:** B-08 (target size), see BUGS.md.
- **Not done:** 768 px sweep; screen-reader (NVDA) pass; the other two research detail pages were checked for overflow and target size only.
- **Deferred:** Day 3 leftovers (Gallery, News, Software projects, Skills regroup, CP links) still wait on owner data.
- **Blocked on owner:** INPUTS #2 (OG image 1200×630), #3, #4, #6–#14.
- **Next:** Day 6 (8 Dec) — SEO + performance: Person JSON-LD, OG 1200×630 derivative (sharp, already bundled), font preload, print stylesheet, 404 polish.
