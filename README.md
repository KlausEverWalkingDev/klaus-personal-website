# Klaus Ferreira — personal website

[![coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FKlausEverWalkingDev%2Fklaus-personal-website%2Fbadges%2Fcoverage.json)](https://github.com/KlausEverWalkingDev/klaus-personal-website/actions/workflows/test-coverage.yml)

Personal site and blog by Klaus Ferreira, built with [Analog](https://analogjs.org) (Angular).

## Stack

- [Analog](https://analogjs.org) + Angular (standalone components)
- [Tailwind CSS](https://tailwindcss.com) v4
- [Shiki](https://shiki.style) for code highlighting in posts
- [Vitest](https://vitest.dev) for testing

## Structure

```
src/
├── app/
│   ├── pages/                      # file-based routing
│   │   ├── index.page.ts           # home
│   │   ├── about.page.ts           # about
│   │   ├── blog/index.page.ts      # post list
│   │   └── blog/[slug].page.ts     # post
│   ├── app.ts                      # layout (header, nav, footer)
│   ├── date.pipe.ts                # dates in pt-BR
│   └── post-utils.ts               # sorting and reading time
├── content/
│   └── blog/                       # Markdown posts
├── server/
│   └── routes/
│       ├── rss.xml.ts              # RSS feed
│       └── posts/[id].ts           # redirects /posts/:id -> /blog/:id
└── styles.css                      # theme tokens and global styles
```

## Commands

```bash
pnpm install                        # install dependencies
pnpm dev                            # dev server at http://localhost:5173
pnpm build                          # production build in dist/
pnpm preview                        # serve the build (Nitro)
pnpm test                           # tests with Vitest
pnpm test:coverage                  # run tests and generate coverage report
pnpm test:coverage:check            # same, but fails the shell when below the thresholds
```

## Coverage

Run `pnpm test:coverage` to generate a coverage report in the `coverage/` directory. Open `coverage/index.html` to view the interactive HTML report. A machine-readable summary is written to `coverage/coverage-summary.json` (reporter `json-summary`).

### Honest measurement

Coverage measures **all** of `src/**/*.ts`, not only the files a test happens to import. Without `coverage.include`, Istanbul/v8 reports only the files touched by tests, which inflates the percentages: the default run measured 42.85% statements (6 of 14) in `app.ts` alone, while 14 of the 15 source files were never measured.

`vite.config.ts` sets `include: ['src/**/*.ts']`, so the numbers reflect the real source tree. The same two configurations differ sharply: 42.85% / 0% / 50% / 33.33% (statements / branches / functions / lines) by default versus the honest numbers below.

Current numbers (`pnpm test:coverage`):

| Metric | Covered / Total | % |
|---|---|---|
| Statements | 103 / 106 | 97.16% |
| Branches | 44 / 54 | 81.48% |
| Functions | 20 / 21 | 95.23% |
| Lines | 93 / 95 | 97.89% |

### Thresholds (ratchet)

`vite.config.ts` sets global `coverage.thresholds` as a floor a few points below the current numbers, so unrelated work does not fail on noise but a real drop does:

```ts
thresholds: { statements: 95, branches: 78, functions: 92, lines: 95 }
```

`vitest run --coverage` exits non-zero below that floor, and the CI job runs exactly that command, so the thresholds are the single source of truth. `pnpm test:coverage:check` is an alias of the same command for use in local pre-push checks. Raise each number as tests are added; Vitest can suggest the next set with `thresholds.autoFix`.

### Known gaps

- `src/server/routes/rss.xml.ts` sits at 90.9% statements: the branch that handles a missing `src/content/blog` folder is not exercised, because the folder exists in the repository.

### Live coverage badge

The [![coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FKlausEverWalkingDev%2Fklaus-personal-website%2Fbadges%2Fcoverage.json)](https://github.com/KlausEverWalkingDev/klaus-personal-website/actions/workflows/test-coverage.yml) badge in the header shows the statements coverage of the default branch. Each push to `prod` builds a JSON endpoint on the `badges` branch that Shields.io reads; the same workflow runs the tests, so the badge always matches the last successful run.

### Exclusions & Justifications

The following paths are excluded from coverage analysis as they contain generated code, bootstrapping logic, or third-party dependencies:
- `src/**/*.spec.ts`, `src/**/*.test.ts`: the tests themselves.
- `src/test-setup.ts`: Vitest setup/bootstrap.
- `src/vite-env.d.ts`: ambient type declarations, no runtime code.
- `src/**/*.module.ts`: Angular module configuration (none present today).

The bootstrap entry points `src/main.ts` and `src/main.server.ts` are **not** excluded; they stay in the measurement so the report reflects the real source tree.

## Publishing a post

Create a file in `src/content/blog/<slug>.md`:

```markdown
---
title: 'Post title'
slug: 'post-slug'
date: '2026-01-31'
description: 'Short summary that appears in the list and feed.'
---
```

- The post is available at `/blog/<slug>`.
- The blog list and RSS feed are generated from the posts.
- The `slug` must match the filename (without `.md`).
- Posts are sorted by date, newest first.

## Theme

Dark theme is the default. The toggle button in the header saves the choice in `localStorage` (key `theme`) and applies 
it before the first paint to avoid flash.

## Deploy

The build generates a static site in `dist/analog/public` (pre-rendered pages) and a Nitro server in `dist/analog/server`. 
To deploy a static site, publish `dist/analog/public`. 
The `/posts/:id` → `/blog/:id` redirect and the pre-rendered feed are already included in the build.

The domain and sitemap use `https://klaus.devcaminhante.org` (defined in `vite.config.ts` and `index.html`). Adjust if 
the address changes.

## License
This repository is licensed under the `GNU General Public License v3.0`. For more detail, please read [LICENSE](LICENSE).
