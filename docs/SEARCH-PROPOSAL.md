# Site search: proposal

**Status:** written 23 Dec 2026, **waiting for the owner's decision** (INPUTS #31–32). Nothing has been built.

## Short version
Add a small search page at `/search/` that looks through the site's own text in the visitor's browser. It needs no
server, no outside service and no new package. The script and index load only on that page.

**Is it worth it?** The site has 10 pages, and the menu already reaches most of them in one click, so search adds little today. It
becomes useful once publications, news or more projects are added. Waiting is a reasonable answer.

## What the design documents say
- None of the seven design PDFs asks for site search. The word appears only in the sense of search engines (SEO).
- CLD §9.3 limits browser scripts to the theme switch and navigation "demonstrated to be necessary". SAD ADR-16 and SRS
  NFR-03 also ask for minimal JavaScript. Search is therefore an **exception the owner has to approve**.
- It stays within the hard limits: static hosting, no backend, no database, no external dependency, nothing collected
  about visitors (NFR-22).

## Where it would go
| Option | What the visitor sees | Cost |
|--------|-----------------------|------|
| **A. Search page + header link (recommended)** | A "Search" link beside the theme button opens `/search/` | New route, one added link in the frozen `Header.astro`. No script on other pages. |
| B. Pop-up search in the header | A box opens over any page | Script on every page, focus trapping, more to test. Edits the frozen header more heavily. |
| C. Search page, linked from the footer only | Same page as A, harder to find | New route, one added link in the frozen `Footer.astro`. |

The link would go beside the theme button, not in the main menu, so the approved menu order stays the same. The header
is already tight at 360 px, so the link's fit there must be checked first; if it does not fit, it goes in the mobile menu.

## How it would work
1. **Index.** A new `scripts/build-search-index.mjs` runs after `astro build`, reads the finished pages in `dist/` and
   writes `dist/search-index.json`, with one record per heading (page address, page title, heading, text). It reads only `<main>` and skips the
   404 and search pages.
2. **Why read the finished pages and not the data files:** only text already visible on the site can enter the index.
   Unconfirmed results and hidden sections stay out. The CV PDF is not read, so its phone number and home area stay out.
3. **Wiring.** Only the `build` script in `package.json` changes: `astro build && node scripts/build-search-index.mjs`.
   `npm test` must call that same build. The deploy workflow runs `npm run build`, so it needs no change, nor does `astro.config.mjs`.
   In `astro dev` the index does not exist, so the page must say search is unavailable there.
4. **Addresses.** Records store paths without the base (`research/resse-unet/`). The page adds the base through
   `sitePath`, so search works at `/` and `/portfolio`.
5. **Matching.** Ignore capitals, accents and hyphens, and require every typed word. Heading matches rank above page title
   matches, which rank above body text. Results are inserted as text, never as HTML.
6. **Result links.** Home results can jump to their section because home sections have ids. Other pages have no section
   ids, so those results open at the top of the page. Adding ids is a possible later step.

## Accessibility and fallback
- A labelled search field in a `role="search"` form, usable by keyboard alone, with visible focus and targets of at least 24 px.
- The number of results is announced through a polite live region. There is a clear "no results" message.
- Without JavaScript, or if the index fails to load, the page shows plain links to every main page.

## Size
Measured on 23 Dec 2026 with a throwaway prototype on the real build at `/`:

| | Uncompressed | Gzip |
|---|---|---|
| Index (50 records, 10 pages) | 19.7 KB | 5.3 KB |
| Home page HTML, for comparison | 36.5 KB | 7.2 KB |

**Proposed limits:** index at most 25 KB gzip; script at most 3 KB gzip (a target, as no script has been written). Both load on
`/search/` only. The build check fails if either is exceeded.

**Prototype searches:** each query took about 1 ms or less in Node on this PC (not measured in a browser or on a phone).
"unet" first found nothing because the pages say "U-Net"; ignoring hyphens fixed it (14 results). "icpc" finds the
competitive programming section, "debate" finds the Journey page, and "95.49" finds nothing, as intended.

## Checks to add to `check-site.mjs`
- The index exists, parses and is within its size limit.
- Every address in it leads to a built page, at both bases.
- It contains none of the unconfirmed metrics ("95.49") and no phone number.

## What needs the owner's yes
1. The feature itself, as an exception to the minimal-JavaScript rule.
2. The new `/search/` route.
3. One added link in the frozen `Header.astro` (option A) or `Footer.astro` (option C).

If the answer is yes, a daily session builds it and tests both bases, 360 / 768 / 1440 px, light and dark, and keyboard use.
