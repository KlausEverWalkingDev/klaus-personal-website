# Klaus Ferreira — personal website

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
│   ├── pages/            # file-based routing
│   │   ├── index.page.ts       # home
│   │   ├── about.page.ts       # about
│   │   ├── blog/index.page.ts  # post list
│   │   └── blog/[slug].page.ts # post
│   ├── app.ts            # layout (header, nav, footer)
│   ├── date.pipe.ts      # dates in pt-BR
│   └── post-utils.ts     # sorting and reading time
├── content/
│   └── blog/             # Markdown posts
├── server/
│   └── routes/
│       ├── rss.xml.ts    # RSS feed
│       └── posts/[id].ts # redirects /posts/:id -> /blog/:id
└── styles.css            # theme tokens and global styles
```

## Commands

```bash
pnpm install     # install dependencies
pnpm dev         # dev server at http://localhost:5173
pnpm build       # production build in dist/
pnpm preview     # serve the build (Nitro)
pnpm test        # tests with Vitest
```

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
