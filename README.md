# Enerza Corporation website

Bilingual (English / Arabic) company website. Astro 7 static site, Tailwind CSS 4, TypeScript.
The current public release is in `public-site/`, a static export with English and Arabic pages.
Contact details use email links; this export does not include an enquiry-form backend or CMS.
The Astro source in `src/` remains the earlier setup baseline and does not regenerate this export.

## Requirements

- Node.js version specified in `.nvmrc`.

## Run locally

```bash
npm install
cp .env.example .env   # fill in values when the form and CMS are added
npm run dev            # http://localhost:4321  (Arabic at /ar/)
```

## Checks

| Command             | What it does                                                      |
| ------------------- | ----------------------------------------------------------------- |
| `npm run lint`      | ESLint + Prettier check                                           |
| `npm run typecheck` | Astro + TypeScript type check                                     |
| `npm test`          | Unit tests (Vitest)                                               |
| `npm run build`     | Production build into `dist/`                                     |
| `npm run check`     | All of the above, in order                                        |
| `npm run test:e2e`  | Browser tests (Playwright). Needs `npx playwright install` first. |

## Structure

```
src/pages/        English pages at the root, Arabic under ar/
src/layouts/      BaseLayout: lang, dir, hreflang, canonical
src/i18n/         Locale config and path helpers
src/styles/       Tailwind import + Direction D design tokens
tests/unit/       Vitest
tests/e2e/        Playwright
public-site/      Current static release deployed by GitHub Pages
```

Secrets go in `.env` (never committed). Production values are set in the hosting dashboard.

## GitHub Pages

The `main` branch deploys to GitHub Pages through `.github/workflows/pages.yml`.
The workflow checks the Astro project and publishes `public-site/`; its relative
asset and page links work under the repository's project-page path.
