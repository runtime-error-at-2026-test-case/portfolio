# Owner inputs needed

Drop files at **exactly** these paths (create folders if missing). Nothing is invented in their absence —
sections stay hidden or show a neutral state until each item arrives. Tell Claude when a file is in.

## Images (you upload)
| # | What | Path | Spec |
|---|------|------|------|
| 1 | ✅ **Profile portrait** received 3 Dec 2026 (hero, right column) — wired in Day 2 | `public/images/portrait.jpg` | Square-ish or 4:5 portrait, ≥ 1200 px on the long side, JPG/WebP, plain/neutral background, formal attire. Owner-approved. |
| 2 | ⚠️ **Social/OG preview image** — `og.jpg` received but it is 3462×3674 px / 3.4 MB; needs 1200×630, under ~1 MB. Not wired yet (Day 6 will either crop a derivative or use a replacement) | `public/images/og.jpg` | 1200 × 630 px |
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
| 11 | Awards & certificates | tell Claude | ✅ AI-Art-A-Thon 2025 added (verified from RUET CSE page). Still needed: Math Olympiad — need exact title, organiser, date. |
| 12 | Software-project details | tell Claude | Tidal, RUET Medical Center Portal, Food Waste Mgmt, Hall Dining Mgmt, Android bKash Clone, Sign Language Detection → 1–2 sentence description, stack, repo URL. |
| 13 | Role responsibilities (Dream71 QA intern, CoderPals instructor) | tell Claude | 2–4 bullet points each. |
| 14 | Graduation year / CGPA / thesis title (optional) | tell Claude | Shown on About/Journey only if provided. |

## Environment
| # | What |
|---|------|
| 15 | ~~Upgrade Node.js~~ — **Done** (24.22.3). Restart the Claude app once so scheduled runs pick up the new PATH. |
| 16 | When ready to publish: create the GitHub repo, push, set Pages source to "GitHub Actions" (see README). |


## Added 7 Dec 2026 — research detail pages
Fill `src/data/research-details.ts` per slug (tell Claude): problem, motivation, contributions, preprocessing, method, experimental setup, metrics, limitations, future work, and any results **you confirm** (published only with `verified: true`). Figures: `public/images/research/<slug>/figure-01.png` plus caption + alt text.
