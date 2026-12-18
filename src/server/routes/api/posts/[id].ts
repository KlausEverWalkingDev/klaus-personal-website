/**
 * Dev bridge for `/posts/:id` — see `devRootServerRoutes()` in `vite.config.ts`.
 *
 * Analog's Nitro dev integration only forwards `/api/*` to Nitro, so the root
 * handler in `../../posts/[id]` is unreachable in `pnpm dev`. Re-exporting the
 * same handler here registers it at `/api/posts/:id` as well; in production
 * both URLs serve the same redirect, and the canonical one stays `/posts/:id`.
 */
export { default } from '../../posts/[id]';
