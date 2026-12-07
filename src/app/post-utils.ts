import type { ContentFile } from '@analogjs/content';

import type { PostAttributes } from './post-attributes.type';

/** Only the posts that live under `src/content/blog/`. */
export const isBlogPost = (file: ContentFile<PostAttributes>) =>
  file.filename.includes('/src/content/blog/');

/** Newest first. */
export function sortByDateDesc(
  files: ContentFile<PostAttributes>[],
): ContentFile<PostAttributes>[] {
  return [...files].sort((a, b) => {
    const left = a.attributes.date ?? '';
    const right = b.attributes.date ?? '';

    return left < right ? 1 : left > right ? -1 : 0;
  });
}

/** Rough reading time in minutes, at ~200 words per minute. */
export function readingTime(content: unknown): number {
  if (typeof content !== 'string') {
    return 1;
  }

  const words = content.trim().split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.round(words / 200));
}
