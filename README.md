# Mashiyat Zahir Sudha — Academic Portfolio

A research-focused academic portfolio built with Astro, TypeScript, and Tailwind CSS. Astro generates static HTML at build time; the published site has no application server, database, visitor accounts, or contact-form service.

## Requirements

- Node.js 24 or newer
- npm

## Local development

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

The static site is written to `dist/`.

## Publish with GitHub Pages

1. Create a GitHub repository and push this project from your own computer.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
3. Push to the `main` or `master` branch. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.

The workflow selects the correct base path for a user site (`owner.github.io`) or a project site (`owner.github.io/repository`). You can run the same configuration locally by setting `SITE_URL` and `BASE_PATH` before `npm run build`.

## Content to confirm before publishing

Update `src/data/profile.ts` with a verified professional email, approved CV file path, and real profile URLs. Place the latest owner-approved CV in `public/` and set `cvPath` to its public path before adding a CV link. Add a portrait only after the owner supplies or approves the image. Review project descriptions against the final research documents before adding results or metrics.

The initial profile intentionally omits publication, award, gallery, and news sections because no verified entries were supplied with the design package. Reported research metrics in the draft requirements were not published. Update the source data when verified information becomes available.

## Performance and capacity

- Pages are pre-rendered to static HTML; requests do not invoke a runtime application server or database.
- Client JavaScript is limited to the theme toggle and mobile menu.
- Fonts and profile imagery are not fetched from third-party services.
- Static files avoid per-visitor application-server computation.

This architecture is designed to serve a large concurrent audience efficiently. GitHub Pages documents a soft 100 GB monthly bandwidth limit and says rate limits may apply. A source-code build cannot guarantee 1,000 simultaneous users; validate against the live host before relying on that traffic target.
