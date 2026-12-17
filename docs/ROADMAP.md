# 7-Day Build Roadmap — Academic Research Portfolio

Daily routine: **05:00–05:20 (20-minute hard limit — finish and verify fewer items rather than leave any half-done; defer the rest)**, Day 1 = 3 Dec 2026 → Day 7 = 9 Dec 2026.
Each session reads this file, `docs/APPROVED.md`, `docs/BUGS.md` and `docs/INPUTS-NEEDED.md` first.

## Source of truth (read-only, never contradict)
`E:\Educational portfolio\documents\` (was `F:\` on the first machine) — SRS v1.1, UIUX v1.0 (approved), DSHW-001, HFDS-001 (finalized),
SAD v1.1 (approved), CLD v1.0 (approved), BDD v1.1.
Extracted text may be re-created with: `pdftotext -layout "<pdf>" "<out.txt>"`.

## Non-negotiable rules
1. **Never rewrite approved code.** Everything listed in `docs/APPROVED.md` is frozen. Extend by *adding*
   (new files, new optional props, new sections). A bug fix must be the smallest possible edit and be
   logged in `docs/BUGS.md` with cause + verification.
2. **No invented facts.** No fabricated publications, awards, metrics, dates, links, or photos.
   Sections without verified content are *hidden* (HFDS §4, DSHW §4.2). The SRS accuracy metrics
   (95.49 % test accuracy, ~92 % validation accuracy) stay **unpublished** until the owner confirms them.
3. **Stack is fixed:** Astro + TypeScript + Tailwind, static output, GitHub Pages, no backend/DB,
   mailto-only contact, free dependencies only. Prefer zero new dependencies; justify any addition in
   `docs/BUGS.md` → "Decisions".
4. **Palette is fixed** (light `#FFFFFF/#F4F6F9/#182536/#315D85`, dark `#101820/#192632/#E8EDF3/#8CB5DD`).
5. **Owner supplies all images.** Never download/fabricate pictures. Build the slot, make the page
   look correct without the image, and list the exact file path in `docs/INPUTS-NEEDED.md`.
6. **Do not commit or push** unless the owner asked in chat. Leave work in the working tree.
7. **Test before you finish a session:** build at `/` and at `BASE_PATH=/Portfolio`, run
   `node scripts/check-site.mjs` (both bases), check 360 / 768 / 1440 px light + dark in the browser.
   Run the Astro CLI via `node scripts/astro-local.mjs build` if Node < 22.23.4.
8. End every session by appending a dated entry to `docs/PROGRESS.md` (done / bugs found+fixed /
   blocked on owner / next).

## Plan
| Day | Date | Focus | Done when |
|-----|------|-------|-----------|
| 1 | 3 Dec | **Data layer + navigation.** Typed content modules per CLD §6 (projects, publications, experience, social links) alongside existing `profile.ts` (additive). Publications page with truthful empty state; hidden on home until verified entries exist. Add Publications + CV to nav (CV only when `cvPath` set). | Build + checks pass; nav matches UIUX §4. |
| 2 | 4 Dec | **Typography + hero.** Self-host Inter + Source Serif 4 (`@fontsource-variable/*`, free). Hero portrait slot (right column on desktop, compact on mobile) that degrades gracefully with no image. Header/hero CV button. | Fonts load offline; hero OK with and without portrait. |
| 3 | 5 Dec | **Home per HFDS §4:** Awards, Gallery, News sections (hidden when empty) + data files. Software Projects section (names from SRS §3.6 only; visually distinct from Research). Skills regrouped per SRS §3.8. Competitive-programming links (shown only when URL supplied). | All sections render only with verified data. |
| 4 | 6 Dec | **Accessibility pass (WCAG 2.2 AA).** Keyboard walk-through, focus order/visibility, landmarks, heading order, target size ≥ 24 px, reduced motion, link purpose, `aria-current`. Add automated a11y rules to `check-site.mjs`. | No a11y failures in checker; manual keyboard test logged. |
| 5 | 7 Dec | **Research detail pages (FR-04).** Structured sections (problem, motivation, contributions, dataset, preprocessing, method, setup, metrics, results, limitations, future work, links) that render *only when present*. Figure/table slot components. Results block requires `verified: true`. | Three project pages render cleanly with minimal and full data. |
| 6 | 8 Dec | **SEO + performance.** Person JSON-LD, OG image slot, image optimisation helper (Astro `<Image>`/sharp already bundled), preload fonts, print stylesheet for CV-like pages, 404 polish. Cross-browser CSS review. | JSON-LD validates; no layout shift; CSS has fallbacks. |
| 7 | 9 Dec | **Final regression + hand-off.** Full QA matrix, README/deploy guide refresh, owner checklist, acceptance-criteria walk-through (SRS §9) with pass/fail table in `docs/PROGRESS.md`. | SRS §9 table complete; only owner inputs remain. |

If a day's work finishes early, pull the next day's items forward; if blocked on owner input, build the
slot and move on.
