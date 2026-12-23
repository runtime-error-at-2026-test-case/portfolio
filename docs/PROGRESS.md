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

## Day 6 — 18 Dec 2026 (SEO + performance) — run on a new machine, at the owner's request
- **Environment:** this PC had no Node.js and no Visual C++ runtime. Installed Node 26 LTS and `Microsoft.VCRedist.2015+.x64` via winget (see B-10). Working copy is `E:\Educational portfolio\portfolio` (fresh clone of `main` @ `f560ff3`).
- **Done (all additive):**
  - `src/components/HeadExtras.astro`, rendered from `BaseLayout` (one import + one line): `og:image` (+ type, 1200×630, alt) and `twitter:image`; **Person + WebSite JSON-LD on the home page only**, built from `profile.ts`, `awards.ts`, `social.ts` (blank profiles are dropped, nothing invented); `<link rel="preload">` for the Latin Inter and Source Serif 4 files. Verified the preload URLs are the *same hashed files* the CSS loads, so no double download.
  - `scripts/make-og.mjs` (uses `sharp`, already bundled with Astro → no new dependency): crops the owner's `og.jpg` to a full-width 1200:630 band at head-and-shoulders and writes `public/images/og-1200x630.jpg` (112 KB, EXIF/GPS stripped).
  - `src/styles/print.css` (print media only): light palette even when the reader uses dark mode, hides nav/toggles/buttons, static header, keeps headings with content, prints external link URLs.
  - `src/styles/compat.css`: `-webkit-backdrop-filter` for the sticky header (Safari < 18); review notes on `color-mix`, `aspect-ratio`, `inset` (all degrade safely).
  - 404 polish: "Or try one of these pages" (Research, Publications, Projects, CV, Contact) under the existing copy; existing markup untouched.
  - `check-site.mjs`: new rules — `og:image` absolute + resolves + 1200×630 + alt; JSON-LD parses, has schema.org context and `@type`, Person has name + absolute url; home page must have JSON-LD.
- **Verified:** `npm run build` + `check-site.mjs` pass at `/` and `BASE_PATH=/Portfolio` (11 pages each). Inspected built `<head>` and JSON-LD.
- **Bug found+fixed (own code):** B-09 print URL overflow, see BUGS.md.
- **Not done:** `twitter:card` stays `summary` (a value in the frozen head — switching to `summary_large_image` needs owner approval); portrait not re-encoded (138 KB at 300 px display is acceptable); Lighthouse audit (NFR-05) not run.

## Day 7 — 18 Dec 2026 (final regression + hand-off)
- **QA matrix (built site served by `scripts/serve-dist.mjs`):** 11 pages × 360/768/1440 px × light/dark = **66 combinations: 0 horizontal overflow, fonts loaded on every page, stored theme applied, no standalone target < 24 px.** 404 visually checked at 1440 and 375 px. Print rules simulated at A4 width with dark theme active: prints light, chrome hidden, no overflow after B-09 fix.
- **Live site check:** `https://runtime-error-at-2026-test-case.github.io/portfolio/` (all paths, incl. CV) now returns GitHub's *"There isn't a GitHub Pages site here"* 404 → **B-11 (High, open, owner action).**
- **Docs:** README rewritten for the current state (requirements incl. Windows runtime, test commands, content map, docs index); BUGS, INPUTS-NEEDED updated.
- **Not tested here:** Firefox and Safari (only Chromium available in this environment); screen reader (NVDA); Lighthouse.

### SRS §9 acceptance criteria — 18 Dec 2026
| # | Criterion | Result | Evidence / what is missing |
|---|-----------|--------|----------------------------|
| 1 | Publicly accessible through production URL | **FAIL** | Pages site currently unpublished (B-11). Re-enable Pages + redeploy. |
| 2 | Homepage presents owner as academic / researcher | Pass | Hero headline, research interests, selected research, CV CTA. |
| 3 | Research has higher priority than software projects | Pass | Research leads home + nav; no software section yet. |
| 4 | Research section has structured descriptions of approved projects | Partial | Three detail pages with FR-04 structure; per-project facts empty until owner supplies them (INPUTS #4, #9). |
| 5 | Publications distinguish statuses accurately | Pass | All five FR-05 statuses supported; truthful empty state, nothing marked published. |
| 6 | Software projects shown separately from research | **Blocked** | Needs owner descriptions (INPUTS #12). |
| 7 | Academic background and experience accessible | Pass | About + Journey pages; graduation year/CGPA optional (INPUTS #14). |
| 8 | Skills and achievements displayed accurately | Partial | Award verified against RUET source; skills not yet regrouped per FR-08 categories. |
| 9 | CV opens / downloads | Pass (build) | Link resolves at both bases and PDF is in `dist/cv/`; re-check on the live URL once #1 is fixed. |
| 10 | External profile links go to correct destinations | **Blocked** | No profile URLs supplied; nothing fake is shown (INPUTS #7, #8). RUET source link returns 200. |
| 11 | Contact information available | **Blocked** | Contact page shows "will be added when confirmed" — needs email (INPUTS #6). |
| 12 | All navigation links work | Pass | `check-site.mjs` link check, both bases. |
| 13 | Responsive on desktop, tablet, mobile | Pass | 66-combination sweep above. |
| 14 | No layout-breaking defects | Pass | Same sweep; B-01…B-09 closed. |
| 15 | No broken internal / mandatory external links | Pass | Checker + external RUET link 200. |
| 16 | Passes functional and compatibility tests | Partial | Chromium only; Firefox/Safari not run here. |
| 17 | Production uses HTTPS | Pass (once live) | GitHub Pages serves `*.github.io` over HTTPS. |
| 18 | Owner reviews and approves | Pending | Owner sign-off. |

**Hand-off summary:** the code side of the 7-day plan is complete. What remains is owner input (email, profile links, software project details, research facts/metrics, skills grouping) and re-publishing the site.

## Owner certificates — 18 Dec 2026
- **Source:** 8 certificate photos the owner shared via Google Drive; facts read from the certificates, ticked boxes confirmed by the owner in chat.
- **Done:** `awards.ts` +4 entries (RUET CSE Certificate of Excellence 24 Jun 2025; Regional Mathematical Olympiad 2019 — Second Runner-up, Higher Secondary; Creative Talent Hunt 2018 — First Place in Science, Higher Secondary; Bishwo Shahitto Kendro reading programme 2017). Existing AI-Art-A-Thon entry unchanged. New `certifications.ts` (EDGE Python/Django 80 h) rendered as a home "Certifications" section; new `activities.ts` (TIB × RUETdc debate organizer 2022) rendered as "Leadership & activities" on Journey. Types: `Award.url` now optional + `sourceLabel`/`evidence`; new `Certification`, `Activity`.
- **Privacy:** certificate scans are not published; no roll, registration or serial numbers, and no parents' names.
- **Verified:** `npm test` and `--base=/portfolio` checks pass; `tsc --noEmit` clean; browser at 360/768/1440 px: no overflow on home or Journey; visual check of Awards and Leadership sections.
- **SRS §9 update:** #8 (skills and achievements) — achievements now complete from owner sources; skills grouping still pending.

## Day 1 (phase 2) — 18 Dec 2026 (scheduled run, started 10:38)
- **Pre-checks:** working tree clean; `git pull --ff-only` → already up to date; lockfile unchanged, so no `npm ci`.
- **Drive drop folder:** 8 photos (`20261218_0021…0027.jpg`, uploaded 18 Dec 03:01 local). These are the 8 certificate photos already processed in "Owner certificates — 18 Dec 2026". **Nothing new.**
- **Live site:** `https://runtime-error-at-2026-test-case.github.io/portfolio/` → **200**; CV `…/cv/mashiyat_zahir_sudha-resume.pdf` → **200**. Pages is back, so B-11 and INPUTS #16 are resolved. SRS §9 #1 now passes (re-run #9 "CV opens" on live: passes).
- **Done — P1 Skills regroup (FR-08):** new `src/data/skills.ts` (`technicalSkills`: Languages, Web & frameworks, Databases, Machine learning, Testing & QA, Tools, copied from the CV "Skills" section as written) and a `SkillGroup` type in `types.ts`. A new home section "Technical skills" (`#technical-skills`, after "Methods & areas", hidden when the list is empty). It reuses the existing `.skill-group` / `.tag` styles, with a new two-column `.tech-skill-groups` grid that drops to one column at ≤ 700 px. The research tags in `profile.ts` (`skills`) and the existing "Methods & areas" section are unchanged.
- **Choices made unattended:** Soft skills from the CV are not shown (P1 lists six categories only). WordPress stays under Databases as the CV has it. Both are asked in INPUTS #18–19.
- **Verified:** `npm test` (build + checks, base `/`) passes, 11 pages. `SITE_URL=… BASE_PATH=/portfolio` build + `check-site.mjs --base=/portfolio` passes. `tsc --noEmit` is clean. In the browser on the built site at 360 / 768 / 1440 px, light and dark: no horizontal overflow, no tag past the container, 1 column at 360 px and 2 columns at 768 and 1440 px. Screenshots taken at 360 px (dark) and at 1024 and 1440 px.
- **Bugs:** none found.
- **Blocked on owner:** email, profile URLs, research metrics (INPUTS #6–#9); new questions #18–19.
- **Next:** P2 — Journey detail (Dream71 + CoderPals bullets and dates; graduation year 2025).

## Day 2 (phase 2) — 18 Dec 2026 (scheduled task, started by hand at 10:48)
- **Pre-checks:** working tree clean; `git pull --ff-only` → already up to date; lockfile unchanged, `node_modules` present → no `npm ci`.
- **Drive drop folder:** no files created after the previous session. **Nothing new.**
- **Live site:** `/` → **200**; CV `…/cv/mashiyat_zahir_sudha-resume.pdf` → **200**.
- **Done — P2 Journey detail (FR-07, FR-02):** new `src/data/journey.ts` (`experienceDetails`, `educationDetails`, keyed by the `organization` string of the existing `profile.ts` entries, which are unchanged). New types `ExperienceDetail` and `EducationDetail` were appended to `types.ts`. On Journey, each professional entry now shows the exact dates (17 June 2026 – 17 October 2026; 1 May 2024 – 30 June 2025) and two responsibility bullets from the CV. The education entry shows "Bachelor of Science (B.Sc.) · Graduated 2025", and About shows the same line. Everything is inserted conditionally inside the existing entries: no existing markup, copy or CSS value was changed. New page-scoped CSS: `.entry-meta`, `.entry-points` (disc markers; the global reset removes list styles).
- **Choices made unattended:** kept the "Jun – Oct 2026" / "Graduate" eyebrows (approved copy) and added the exact dates beneath them instead; bullets copied from the CV nearly verbatim. Asked in INPUTS #20–21.
- **Verified:** `npm test` (build + checks, base `/`) passes, 11 pages. `SITE_URL=… BASE_PATH=/portfolio` build + `check-site.mjs --base=/portfolio` passes. `tsc --noEmit` is clean. On the built site (`serve-dist.mjs`), Journey and About at 360 / 768 / 1440 px × light / dark = 12 combinations: no horizontal overflow, no element past the viewport, theme applied, bullet markers shown. Screenshots: 360 px dark and 1440 px light.
- **Bugs:** none in existing code. Own code: the first render had no bullet markers (global `list-style: none`). Fixed before commit with `list-style: disc` on the new rule.
- **Blocked on owner:** email, profile URLs, research metrics (INPUTS #6–#9); #18–21.
- **Next:** P3 — Software projects (FR-06) from the CV, no repo links.

## Day 3 (phase 2) — 19 Dec 2026 (scheduled run, 05:00)
- **Pre-checks:** working tree clean; `git pull --ff-only` → already up to date; lockfile unchanged, `node_modules` present → no `npm ci`.
- **Drive drop folder:** no files created after the previous session. **Nothing new.**
- **Live site:** `/` → **200**; CV `…/cv/mashiyat_zahir_sudha-resume.pdf` → **200**.
- **Done — P3 Software projects (FR-06, SRS §9 #6):** new `src/data/software-projects.ts` (4 entries, condensed from the CV "Project Details": Tidal full-stack social media app, Food Waste Management System, RUET Medical Center Web Portal, Real-Time Sign Language Detection System — summary, features, stack). New `SoftwareProject` type appended to `types.ts`. New component `src/components/SoftwareProjectList.astro`, styled apart from the research `ProjectCard` (sans-serif headings, "Software project" label, feature bullets, stack tags, two-column list on a surface-coloured band). New home section `#software-projects` ("Engineering / Software projects") placed **after** the research projects section, hidden when the list is empty. Repository/live links render only when `repoUrl`/`liveUrl` are set — none are set.
- **Choices made unattended:** the name "Tidal" comes from SRS §3.6 (the CV says "Full-Stack Social Media Application"). Hall Dining Management System and Android bKash Clone (SRS §3.6) are **not shown** — they are not on the CV, so there is no description to use. No nav item or new page was added (nav/routes need owner approval); `/projects/` still lists research only. Asked in INPUTS #22–24.
- **Verified:** `tsc --noEmit` clean. `npm test` (build + checks, base `/`) passes, 11 pages. `SITE_URL=… BASE_PATH=/portfolio` build + `check-site.mjs --base=/portfolio` passes. Built site served by `serve-dist.mjs`: home at 360 / 768 / 1440 px × light / dark = 6 combinations, no horizontal overflow, no element past the viewport, 1 column at 360 px and 2 at 768/1440 px, band colour follows the theme. Screenshot at ~1200 px light.
- **Bugs:** none found.
- **SRS §9 update:** #6 (software projects shown separately from research) → **Pass** for the four CV projects (repo links pending owner).
- **Blocked on owner:** email, profile URLs, research metrics (INPUTS #6–#9); repo URLs (#12); #17–24.
- **Next:** P4 — Competitive programming (ICPC/NCPC, platform + handles; profile links only after INPUTS #8), BongoDev bootcamp certificate, "Mymensingh Regional" on the Math Olympiad award.

## Day 4 (phase 2) — 21 Dec 2026 (scheduled run for 05:00, actually started 17:59)
- **Pre-checks:** working tree clean; `git pull --ff-only` → already up to date; lockfile unchanged, `node_modules` present → no `npm ci`. No session ran on 20 Dec.
- **Drive drop folder:** no files created after the previous session. **Nothing new.**
- **Live site:** `/` → **200**; CV `…/cv/mashiyat_zahir_sudha-resume.pdf` → **200**.
- **Done — P4 Competitive programming (FR-09):** new `src/data/competitive-programming.ts` (`contests`: ICPC 2020–2023, NCPC 2021/2023, National Girls' Programming Contest 2021/2022, Ada Lovelace National Girls' Programming Contest 2021/2022; `programmingProfiles`: Codeforces `_Seeker__`, AtCoder `Sudha_19`, Beecrowd `SUDHA_19`, Toph `Sudha_19`, VJudge `Sudha_1903029`, LeetCode `_seeker__`). The CV's two-column layout made the handle table hard to read, so the platform ↔ handle mapping was checked against a second (raw-order) text extraction. New types `ContestParticipation` and `ProgrammingProfile` were appended to `types.ts`. A new home section `#competitive-programming` ("Problem solving / Competitive programming") sits after Awards and reuses the `.award-list` style for contests. A new `.cp-profiles` grid shows the handles: 3 columns, or 2 at ≤ 700 px. The section is hidden when both lists are empty. Handles are plain text; a link renders only when `url` is set (none are set, INPUTS #8).
- **Done — BongoDev bootcamp → Certifications:** added to `certifications.ts` as written on the CV. `Certification.date` became optional (the CV gives no date). The existing render prints nothing for a missing date, so its markup is unchanged.
- **Done — Math Olympiad:** the award description now starts with "Mymensingh Regional round," (data only; title unchanged).
- **Choices made unattended:** ratings, solved counts and contest counts from the CV are **not** published because they go out of date (INPUTS #26). "Cython-Programming" is kept as on the CV (INPUTS #25). The Srizonshil Medha / AI Art-A-Thon competitions were already on the site as awards, so they were not duplicated.
- **Verified:** `tsc --noEmit` is clean. `npm test` (build + checks, base `/`) passes, 11 pages. `SITE_URL=… BASE_PATH=/portfolio` build + `check-site.mjs --base=/portfolio` passes. On the built site (served by `serve-dist.mjs`, then stopped), home at 360 / 768 / 1440 px with light and dark both covered (6 combinations): no horizontal overflow, no element of the new section past the viewport, handle grid at 2 / 3 / 3 columns, theme colours applied. The Mymensingh text and the 2 certification entries render. Screenshot at 1440 px light.
- **Bugs:** none found.
- **Blocked on owner:** email, profile URLs, research metrics (INPUTS #6–#9); #17–27.
- **Next:** P5 — research detail pages (`research-details.ts` for the thesis and ResSE-U-Net from the CV; results stay `verified: false`).
## Day 5 (phase 2) — 22 Dec 2026 (scheduled run for 05:00, actually started 17:52)
- **Pre-checks:** working tree clean; `git pull --ff-only` → already up to date; `node_modules` present, lockfile unchanged → no `npm ci`. Local `main` was 5 commits ahead of `origin/main` (Days 1–4 of phase 2 and the plan commit are not pushed yet).
- **Drive drop folder:** no files created after 18 Dec 03:05 local. **Nothing new.**
- **Live site:** `/` → **200**; CV `…/cv/mashiyat_zahir_sudha-resume.pdf` → **200**.
- **Done — P5 Research detail pages (FR-04):** filled `src/data/research-details.ts` for `bangla-handwritten-character-recognition` (undergraduate thesis) and `resse-unet` from the CV: problem, dataset, preprocessing, method, contributions, evaluation metric names; experimental setup for ResSE-U-Net only. `brain-tumor-analysis` stays empty (not on the CV). `profile.ts` and `research/[slug].astro` are unchanged.
- **Choices made unattended:** results are `verified: false` with **no values stored**. The CV's "strong F1-scores" and "competitive with recent state-of-the-art models" are performance claims, so they are left out too. Facts are not shared between the two projects (SRS §3.4). The "Problem" text is worded from the CV's task descriptions, as the CV has no problem statement. Motivation, limitations and future work are not on the CV and stay hidden. Asked in INPUTS #28–30.
- **Verified:** `tsc --noEmit` clean. `npm test` (base `/`) passes, 11 pages. `SITE_URL=… BASE_PATH=/portfolio` build + `check-site.mjs --base=/portfolio` passes. No built HTML page contains "95.49" or "92%" at either base. On the built site (`serve-dist.mjs`, then stopped), both pages at 360 / 768 / 1440 px × light / dark = 12 combinations: no horizontal overflow, theme applied. The brain tumor page had no overflow and no empty sections. Widths were tested in same-origin iframes. Screenshots of the new sections were viewed in light mode only.
- **Bugs:** B-13 found and fixed (missing bullet markers on research detail lists), see BUGS.md.
- **SRS §9 update:** #4 (structured descriptions of approved projects) stays **Partial**: two of three pages now have detail; the brain tumor page and the results wait for the owner.
- **Blocked on owner:** email, profile URLs, research metrics (INPUTS #6–#9); #17–30.
- **Next:** P6 — write `docs/SEARCH-PROPOSAL.md` (proposal only; build after the owner approves).

## Day 6 (phase 2) — 23 Dec 2026 (scheduled run for 05:00, actually started 11:27)
- **Pre-checks:** working tree clean; `git pull --ff-only` → already up to date; `node_modules` present, lockfile unchanged → no `npm ci`. Local `main` was 6 commits ahead of `origin/main`, so the phase-2 work of Days 1–5 is not on the live site yet.
- **Drive drop folder:** only the 8 certificate photos uploaded on 18 Dec 03:01 local, already processed. **Nothing new.**
- **Live site:** `/` → **200**; CV `…/cv/mashiyat_zahir_sudha-resume.pdf` → **200**.
- **Done — P6 Site search, proposal only:** new `docs/SEARCH-PROPOSAL.md`. It recommends a `/search/` page with an index made from the built pages, no new dependency, and script on that page only. No file in `src/`, `scripts/` or `package.json` changed.
- **Findings:** a text search of the seven design PDFs found no requirement for site search, and CLD §9.3 / ADR-16 limit browser scripts, so the feature needs the owner's approval. A throwaway prototype (not in the repo) on the real build gave 50 records, 19.7 KB, 5.3 KB gzip. It also showed that hyphens must be ignored ("unet" found nothing until then).
- **Verified:** `npm test` (build + checks, base `/`) passes, 11 pages. `SITE_URL=… BASE_PATH=/portfolio` build + `check-site.mjs --base=/portfolio` passes. `tsc --noEmit` is clean. Built pages at both bases contain no "95.49". No browser check, because nothing visual changed.
- **Bugs:** none found.
- **Blocked on owner:** search decision (INPUTS #31–32); email, profile URLs, research metrics (#6–#9); #17–30.
- **Next:** P7 — quality pass (Lighthouse or equivalent on home + one research page, keyboard spot-check).

## Owner request — 23 Dec 2026 (Cosmos added to Software projects)
- **Done:** the owner supplied the Cosmos technical report and asked to add it. New first entry in `src/data/software-projects.ts` (summary, 5 features, stack). Data only: no component, page or CSS change.
- **Choices made:** no live or repository link yet (INPUTS #33). Tidal is kept unchanged although it may be an earlier version of the same app (INPUTS #34).
- **Verified:** `tsc --noEmit` clean. Build + checks pass at `/` and `/portfolio` (11 pages). Home at 360 / 768 / 1440 px × light / dark = 6 combinations: no horizontal overflow, 5 entries. Screenshot at ~1200 px light.
- **Next:** P7 (unchanged).

- **Follow-up, 23 Dec 2026:** the owner confirmed Tidal is an earlier version of Cosmos and asked to remove it. Entry removed from `software-projects.ts` (4 projects remain); INPUTS #34 closed. Build + checks pass at `/` and `/portfolio`.

## Owner request — 23 Dec 2026 (Sign language project details)
- **Done:** the "Real-Time Sign Language Detection System" entry in `software-projects.ts` is now "Letstalk — real-time sign language detection", rewritten from the owner's Letstalk report, with the public repository link the owner gave.
- **Choices made:** the 60.3% / 78.4% accuracy is shown with its conditions (recorded clips, 3 held-out signers). The project is marked "in progress". Not shown: simulated live and correction results, the 75% target, and Bangla accuracy (no model trained). The research-metrics rule for the thesis and ResSE-U-Net is unchanged.
- **Verified:** `tsc --noEmit` clean; build + checks pass at `/` and `/portfolio`; home at 360 / 768 / 1440 px in light and dark has no horizontal overflow.

## Owner request — 23 Dec 2026 (Bangla sign language in "Questions I'm exploring")
- **Done:** fifth entry "Bangla sign language" added to `researchInterests` in `profile.ts` (existing four unchanged), with tools and methods as tags. It shows on Home and Research, and in the home page's JSON-LD `knowsAbout`. Additive CSS on Home puts it on its own full-width row. The Letstalk summary now says the Bangla work is under way.
- **Choices made:** marked "Work in progress" with no Bangla result, because no Bangla model has been trained yet.
- **Verified:** `tsc --noEmit` clean; build + checks pass at `/` and `/portfolio`; Home and Research at 360 / 768 / 1440 px in light and dark have no horizontal overflow.
