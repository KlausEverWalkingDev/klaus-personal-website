/// <reference types="vitest" />

import analog from '@analogjs/platform';
import angular from '@analogjs/vite-plugin-angular';
import nitro from '@analogjs/vite-plugin-nitro';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const SITE_URL = 'https://klaus.devcaminhante.org';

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
    nitro(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['**/*.spec.ts'],
    reporters: ['default'],
  },
}));
