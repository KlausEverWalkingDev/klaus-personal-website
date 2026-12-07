import { defineEventHandler, getRouterParam, sendRedirect } from 'h3';

/**
 * The previous (Next.js) site served posts at `/posts/<id>`.
 * Keep those links alive and send them to the new `/blog/<id>` URLs.
 */
export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id') ?? '';

  return sendRedirect(event, `/blog/${encodeURIComponent(id)}`, 301);
});
