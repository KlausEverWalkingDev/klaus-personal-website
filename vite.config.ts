/// <reference types="vitest" />

import analog from '@analogjs/platform';
import angular from '@analogjs/vite-plugin-angular';
import nitro from '@analogjs/vite-plugin-nitro';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

const SITE_URL = 'https://klaus.devcaminhante.org';

/**
 * Dev-only bridge for root-level server routes (`/rss.xml`, `/posts/:id`).
 *
 * Analog's Nitro dev integration forwards only `/api/*` requests to Nitro;
 * everything else is server-rendered by Angular. The production Nitro server
 * registers `src/server/routes/**` at the root, so these routes work in
 * `pnpm preview`, but in `pnpm dev` they fell through to the `[...not-found]`
 * page and answered with the 404 page.
 *
 * The handlers are also exposed under `/api/*` by the shims in
 * `src/server/routes/api/`, which re-export the root handlers. This
 * middleware (registered before `nitro()`, so it runs before Nitro's `/api`
 * middleware) rewrites the public URLs to those `/api` URLs in dev only and
 * lets Nitro handle the request exactly as in production. The production
 * build, the prerendered `/rss.xml`, and the public URLs are unchanged.
 */
function devRootServerRoutes(): Plugin {
  return {
    name: 'dev-root-server-routes',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? '';
        const path = url.split('?')[0] ?? '';

        if (path === '/rss.xml' || /^\/posts\/[^/]+\/?$/.test(path)) {
          req.url = `/api${url}`;
        }

        next();
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(() => ({
  build: {
    target: ['es2020'],
  },
  resolve: {
    mainFields: ['module'],
  },
  plugins: [
    tailwindcss(),
    analog({
      content: {
        highlighter: 'shiki',
      },
      prerender: {
        routes: [
          '/',
          '/blog',
          '/about',
          '/rss.xml',
          {
            // Every markdown post becomes `/blog/<slug>`.
            contentDir: '/src/content/blog',
            transform: (file) => `/blog/${file.attributes['slug']}`,
          },
        ],
        // Analog writes a sitemap from the prerendered routes.
        sitemap: {
          host: SITE_URL,
        },
      },
    }),
    angular(),
    // Must run before nitro(): its dev middleware forwards `/api/*` to
    // Nitro, and the rewrite above has to happen before that check.
    devRootServerRoutes(),
    nitro({ ignore: ['**/*.spec.ts', '**/*.test.ts'] }),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['**/*.spec.ts'],
    reporters: ['default'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: [
        'src/**/*.spec.ts',
        'src/**/*.test.ts',
        'src/test-setup.ts',
        'src/vite-env.d.ts',
        'src/**/*.module.ts',
      ],
      reporter: ['text', 'text-summary', 'json-summary', 'html'],
      thresholds: {
        statements: 95,
        branches: 78,
        functions: 92,
        lines: 95,
      },
    },
  },
}));
