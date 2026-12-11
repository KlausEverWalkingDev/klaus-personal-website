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
