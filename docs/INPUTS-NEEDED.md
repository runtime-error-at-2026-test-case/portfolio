# Owner inputs needed

Drop files at **exactly** these paths (create folders if missing). Nothing is invented in their absence —
sections stay hidden or show a neutral state until each item arrives. Tell Claude when a file is in.

## Images (you upload)
| # | What | Path | Spec |
|---|------|------|------|
| 1 | ✅ **Profile portrait** received 3 Dec 2026 (hero, right column) — wired in Day 2 | `public/images/portrait.jpg` | Square-ish or 4:5 portrait, ≥ 1200 px on the long side, JPG/WebP, plain/neutral background, formal attire. Owner-approved. |
| 2 | ✅ **Social/OG preview image** — done 18 Dec 2026: `og-1200x630.jpg` (112 KB) derived from your `og.jpg` by `scripts/make-og.mjs` and wired on every page. To change it, replace `og.jpg` and rerun the script. | `public/images/og.jpg` | 1200 × 630 px |
| 3 | **Academic gallery** (seminars, conferences, presentations) | `public/images/gallery/01.jpg`, `02.jpg`, … | ≥ 1600 px wide, one caption each (send captions in chat) |
| 4 | **Research figures** (architecture diagrams, result plots) | `public/images/research/<slug>/figure-01.png` … | Slugs: `bangla-handwritten-character-recognition`, `resse-unet`, `brain-tumor-analysis`. Send a caption + alt text for each. |

## Documents & facts
| # | What | Where | Notes |
|---|------|-------|-------|
| 5 | ✅ **CV received 3 Dec 2026** as `public/cv/mashiyat_zahir_sudha-resume.pdf` (wired via `cvPath`; file name kept as uploaded) | `public/cv/…` | Enables the CV button (header, hero, contact). |
| 6 | **Professional email** | tell Claude → `profile.email` | Publicly displayed; choose one you're happy to expose. |
| 7 | GitHub / LinkedIn / Google Scholar / ORCID URLs | tell Claude | Only real profiles; blanks stay hidden. |
| 8 | Competitive-programming profile URLs (Codeforces, Toph, VJudge, Beecrowd, AtCoder, LeetCode) | tell Claude | Optional. |
| 9 | **Verify research metrics** | tell Claude | SRS draft: Bangla OCR test acc. 95.49 % (BanglaLekha-Isolated, 84 classes); ResSE-U-Net ≈ 92 % *validation*. Confirm against your final experiment reports (and which split) before they're published. |
| 10 | Publication / manuscript status | tell Claude | Title, authors, venue, year, status (published/accepted/under review/submitted/in preparation). Hidden if none. |
| 11 | Awards & certificates | tell Claude | ✅ AI-Art-A-Thon 2025 added (verified from RUET CSE page). ✅ 18 Dec 2026, from owner certificates: RUET CSE Certificate of Excellence (24 Jun 2025), Regional Math Olympiad 2019 2nd runner-up (Higher Secondary), Creative Talent Hunt 2018 first place in Science, Bishwo Shahitto Kendro reading programme 2017; Django/EDGE training under Certifications; TIB × RUETdc debate organizer on Journey. Not published by choice: Code Studio UI/UX workshop. Scans not published (contain parents' names, roll/registration numbers). |
| 12 | Software-project details | tell Claude | Tidal, RUET Medical Center Portal, Food Waste Mgmt, Hall Dining Mgmt, Android bKash Clone, Sign Language Detection → 1–2 sentence description, stack, repo URL. |
| 13 | Role responsibilities (Dream71 QA intern, CoderPals instructor) | tell Claude | 2–4 bullet points each. |
| 14 | Graduation year / CGPA / thesis title (optional) | tell Claude | Shown on About/Journey only if provided. |

## Environment
| # | What |
|---|------|
| 15 | ~~Upgrade Node.js~~ — **Done** (24.22.3). Restart the Claude app once so scheduled runs pick up the new PATH. |
| 16 | ✅ **Resolved — live site and CV return 200 (checked 18 Dec 2026, 10:40).** Was: **Re-publish the site (18 Dec 2026):** the repo exists, but the Pages site is currently down ("There isn't a GitHub Pages site here"). Settings → Pages → Source: **GitHub Actions**, then push or re-run the "Deploy to GitHub Pages" workflow. See BUGS B-11. |
| 17 | Approve switching `twitter:card` to `summary_large_image` (bigger preview on X/Twitter). Optional. |


## Added 7 Dec 2026 — research detail pages
Fill `src/data/research-details.ts` per slug (tell Claude): problem, motivation, contributions, preprocessing, method, experimental setup, metrics, limitations, future work, and any results **you confirm** (published only with `verified: true`). Figures: `public/images/research/<slug>/figure-01.png` plus caption + alt text.

## Added 18 Dec 2026 — phase 2, Day 1 (skills regroup)
| # | Question | Notes |
|---|----------|-------|
| 18 | Your CV lists **WordPress** under "Databases". The site copies that as written. Should it move to "Web & frameworks"? | One-line change in `src/data/skills.ts`. |
| 19 | The CV's **Soft skills** line (critical thinking, problem solving, teamwork and decision making, creative and content writing) is **not** shown, because FR-08 / ROADMAP P1 lists only six technical categories. Want it added? | Optional. |

## Added 18 Dec 2026 — phase 2, Day 2 (Journey detail)
Items #13 (role responsibilities) and #14 (graduation year) are now **filled from your CV**: Dream71 and CoderPals bullets with exact dates on Journey; "Bachelor of Science (B.Sc.) · Graduated 2025" on Journey and About. Data lives in `src/data/journey.ts`. CGPA and thesis title are still not shown (not on the CV as a fact to publish).

| # | Question | Notes |
|---|----------|-------|
| 20 | The Education entry's date label still reads **"Graduate"** (approved copy in `profile.ts`). Change it to **"2025"**? | One-value change; needs your OK because it alters approved copy. |
| 21 | The CV bullets were copied nearly word for word (one serial comma dropped). Happy with that wording on the site, or want shorter versions? | Optional. |

## Added 19 Dec 2026 — phase 2, Day 3 (software projects)
Four software projects from your CV are now on the home page (section "Software projects", after the research projects). Data lives in `src/data/software-projects.ts`.

| # | Question | Notes |
|---|----------|-------|
| 22 | **Repository / live URLs** for Tidal (backend + frontend), Food Waste Management, RUET Medical Center Portal, Sign Language Detection. The CV only shows "github-link" placeholders. | Links appear automatically once added (`repoUrl`, `liveUrl`). |
| 23 | **Hall Dining Management System** and **Android bKash Clone** are listed in the SRS but not on your CV, so they are not shown. Send a 1–2 sentence description + stack if you want them added. | Optional. |
| 24 | Want a nav entry or a separate page for software projects? Currently "Projects" in the nav goes to the research archive. | Changes nav/routes → needs your OK. |

## Added 21 Dec 2026 — phase 2, Day 4 (competitive programming)
A "Competitive programming" section is now on the home page, after Awards: ICPC 2020–2023, NCPC 2021/2023, the two girls' contests (2021, 2022), and your six judge handles as plain text. The BongoDev bootcamp is under Certifications, and the Math Olympiad award now says "Mymensingh Regional round". Data lives in `src/data/competitive-programming.ts`.

| # | Question | Notes |
|---|----------|-------|
| 25 | Your CV says the BongoDev bootcamp covered **"Cython-Programming"**. Is that right, or should it say **"Python Programming"**? The site copies the CV as written. A date for it would also help. | One-line change in `src/data/certifications.ts`. |
| 26 | Do you want **ratings, solved counts and contest counts** shown (e.g. Codeforces 873 rating, 257 solved, 54 contests; "375+ problems solved")? They are left out because they go out of date. | Optional. |
| 27 | Item #8 is still open: confirm the **profile URLs** for the six handles. They become links as soon as a `url` is set. | Codeforces `_Seeker__`, AtCoder `Sudha_19`, Beecrowd `SUDHA_19`, Toph `Sudha_19`, VJudge `Sudha_1903029`, LeetCode `_seeker__`. |

## Added 22 Dec 2026 — phase 2, Day 5 (research detail pages)
The Bangla character recognition (thesis) and ResSE-U-Net pages now show problem, dataset, preprocessing, method, contributions and evaluation metric names from your CV (plus experimental setup for ResSE-U-Net). **No accuracy values are shown** (item #9 is still open). Data lives in `src/data/research-details.ts`.

| # | Question | Notes |
|---|----------|-------|
| 28 | The CV gives **166K images** for the thesis and **140K+ images** for ResSE-U-Net, both on BanglaLekha-Isolated. Are both right (for example, a subset for ResSE-U-Net)? | Each page shows its own CV figure, as "about 166,000" and "more than 140,000". |
| 29 | Send **motivation, limitations and future work** for both projects, and the **experimental setup** for the thesis (framework, split, optimizer). | The CV does not cover these, so the sections stay hidden. |
| 30 | **Brain tumor image analysis** is not on your CV, so its detail sections are still empty. Send the facts, or say if you want the page left as it is. | Existing summary is unchanged. |

## Added 23 Dec 2026 — phase 2, Day 6 (site search proposal)
Nothing was built. The plan is in `docs/SEARCH-PROPOSAL.md`.

| # | Question | Notes |
|---|----------|-------|
| 31 | Do you want **site search**? Yes, not now, or no. | The design documents do not ask for it, and the site has only 10 pages, so waiting is fine. A yes also approves its script (the design documents ask for minimal JavaScript) and a new `/search/` page. |
| 32 | If yes, where should the link go: **header, beside the theme button (recommended)**, a pop-up in the header, or footer only? | Header and footer are frozen files, so this needs your OK. |

## Added 23 Dec 2026 — Cosmos project
Cosmos is now the first entry under Software projects on the home page. Data lives in `src/data/software-projects.ts`.

| # | Question | Notes |
|---|----------|-------|
| 33 | Should Cosmos get a **"Live site" link**? | Set `liveUrl` once you say yes. The code repository is private, so no repository link. |
| 34 | ✅ **Tidal is an earlier version of Cosmos** — confirmed 23 Dec 2026; the Tidal entry was removed. | The CV still describes the older version ("Full-Stack Social Media Application", JWT). Update it when you next revise the CV. |
| 35 | **Letstalk:** send the new accuracy when the ISLR + PopSign run, the webcam test or a Bangla model is finished. | The site shows 60.3% top-1 / 78.4% top-5 (23 Dec 2026). |
