/**
 * Dev bridge for `/rss.xml` — see `devRootServerRoutes()` in `vite.config.ts`.
 *
 * Analog's Nitro dev integration only forwards `/api/*` to Nitro, so the
 * root handler in `../rss.xml` is unreachable in `pnpm dev`. Re-exporting the
 * same handler here registers it at `/api/rss.xml` as well; in production both
 * URLs serve the same feed, and the canonical, prerendered one stays
 * `/rss.xml`.
 */
export { default } from '../rss.xml';
