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

---

# Phase 2 — daily sessions (from 19 Dec 2026)

Agreed with the owner on 18 Dec 2026: one session **every day at 05:00** on this PC
(`E:\Educational portfolio\portfolio`). Rules 1–5, 7 and 8 above still apply. **Rule 6 is replaced by:**

> **6b. Commit, never push.** At the end of a session whose build + checks pass, commit that day's work locally with a
> clear message (`Day N (phase 2): …`). Never `git push`, never force anything, never change git config. The owner
> reviews and pushes. If checks fail, do not commit — leave the work uncommitted and log why.

## Session routine (≈30 min hard limit — finish fewer items rather than leave any half-done)
1. `git status` must be clean (if not: the owner has uncommitted work → do **not** touch it; log and stop).
   `git pull --ff-only origin main`. If that fails, log and stop.
2. Read this file, `docs/APPROVED.md`, `docs/BUGS.md`, `docs/INPUTS-NEEDED.md`, the last entries of `docs/PROGRESS.md`.
3. Check the owner's Drive drop folder (`1BKhOrlmkCv4xASMnLTr_GEJSen0NdaSy`) for files newer than the last session.
   Read them; record what is new in PROGRESS. Never publish a scan/photo of a certificate or anything with personal
   numbers, parents' names, phone or address.
4. Check the live site (`https://runtime-error-at-2026-test-case.github.io/portfolio/`): status of `/` and the CV link.
5. Do the **first unfinished backlog item** below (or the next one if it is blocked). Mark it done here.
6. Test (rule 7), log (rule 8), commit (rule 6b).

## Sources a session may use without asking
- The design PDFs in `E:\Educational portfolio\documents\`.
- The owner's CV `public/cv/mashiyat_zahir_sudha-resume.pdf` (owner-approved) **for**: skills, job responsibilities and
  dates, graduation year, software-project descriptions and stacks, competitive-programming participation and handles,
  research *methods, datasets and preprocessing*.
- Owner certificates and facts the owner confirmed in chat (recorded in PROGRESS/INPUTS).

## Needs the owner first (never publish unasked — list in INPUTS-NEEDED and move on)
- Research **metrics** (95.49 % test, ~92 % validation) — rule 2 still holds even though the CV states them.
- Publishing an **email address**, phone, or any profile/repository URL not yet confirmed.
- Anything in the "Needs the owner's approval" list of `docs/APPROVED.md` (copy, palette, routes, nav, new runtime deps).

## Backlog (in order)
| # | Item | Source | Status |
|---|------|--------|--------|
| P1 | **Skills regroup (FR-08):** categories Languages, Web & frameworks, Databases, Machine learning, Testing & QA, Tools. Additive: new data file + render; keep existing research skill tags. | CV | **done 18 Dec 2026** (Day 1, phase 2) |
| P2 | **Journey detail (FR-07, FR-02):** Dream71 + CoderPals responsibility bullets and exact dates; graduation year 2025 on Journey/About. | CV | **done 18 Dec 2026** (Day 2, phase 2) |
| P3 | **Software projects (FR-06, SRS §9 #6):** Full-stack social media app (Tidal), Food Waste Management, RUET Medical Center Portal, Real-Time Sign Language Detection — description + stack; visually distinct from Research; no repo links until owner gives URLs. | CV | **done 19 Dec 2026** (Day 3, phase 2) — home section; Hall Dining + bKash Clone omitted (not on CV) |
| P4 | **Competitive programming (FR-09):** ICPC 2020–2023, NCPC 2021/2023, girls' contests; platform + handle list. Profile links only after the owner confirms them (INPUTS #8). Bootcamp certificate (BongoDev) → Certifications. Add "Mymensingh Regional" to the Math Olympiad award. | CV | **done 21 Dec 2026** (Day 4, phase 2) — home section; handles as text only, no ratings/counts |
| P5 | **Research detail pages (FR-04):** fill `research-details.ts` for the thesis and ResSE-U-Net from the CV (problem, method, dataset size/classes, preprocessing, setup, evaluation). Results stay `verified: false` until the owner confirms. | CV | **done 22 Dec 2026** (Day 5, phase 2) — thesis + ResSE-U-Net filled; no accuracy values published; motivation, limitations, future work and brain tumour page need the owner |
| P6 | **Site search ("Search Part"):** write `docs/SEARCH-PROPOSAL.md` (zero-dependency client-side search over a build-time JSON index; UI placement; size budget). Implement only after the owner approves it. | design docs | **proposal done 23 Dec 2026** (Day 6, phase 2) — see `docs/SEARCH-PROPOSAL.md`. **Building it is blocked on the owner (INPUTS #31–32)**: skip to the next item until approved, then implement |
| P7 | **Quality pass:** Lighthouse (or equivalent) audit of home + one research page, fix what is cheap and additive; NVDA/keyboard spot-check notes. | — | todo |
| P8 | When the backlog is empty: one regression sweep per day + process any new owner inputs. | — | ongoing |

## Open owner questions (carry forward until answered)
- The public CV PDF shows phone number and home area (SRS §2.6 says no residential address) — replace it?
- Which email address to publish; confirm GitHub/LinkedIn/CP profile URLs; confirm research metrics.
- Repo is private → GitHub Pages is off (BUGS B-11).
