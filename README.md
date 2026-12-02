# Enerza Corporation website

Bilingual (English / Arabic) company website. Astro 7 static site, Tailwind CSS 4, TypeScript.
The current pages are an early setup preview; the enquiry form and CMS are not implemented yet.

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
docs/             Brief, plan, decisions
```

Secrets go in `.env` (never committed). Production values are set in the hosting dashboard.

## GitHub Pages

The `main` branch deploys to GitHub Pages through `.github/workflows/pages.yml`.
The workflow builds with the repository's project-page base path; local builds
continue to use the root path.
