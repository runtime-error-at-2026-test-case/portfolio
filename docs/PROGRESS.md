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
