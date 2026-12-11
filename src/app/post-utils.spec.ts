import type { ContentFile } from '@analogjs/content';

import type { PostAttributes } from './post-attributes.type';
import { isBlogPost, readingTime, sortByDateDesc } from './post-utils';

const file = (
  filename: string,
  attributes: Partial<PostAttributes>,
): ContentFile<PostAttributes> =>
  ({ filename, attributes, content: '' }) as ContentFile<PostAttributes>;

describe('isBlogPost', () => {
  it('keeps files under src/content/blog/', () => {
    expect(isBlogPost(file('/repo/src/content/blog/a.md', {}))).toBe(true);
  });

  it('drops files outside the blog folder', () => {
    expect(isBlogPost(file('/repo/src/content/pages/about.md', {}))).toBe(
      false,
    );
  });
});

describe('sortByDateDesc', () => {
  it('orders newest first', () => {
    const sorted = sortByDateDesc([
      file('/blog/a.md', { date: '2020-01-01' }),
      file('/blog/c.md', { date: '2022-06-15' }),
      file('/blog/b.md', { date: '2021-09-02' }),
    ]);

    expect(sorted.map((f) => f.filename)).toEqual([
      '/blog/c.md',
      '/blog/b.md',
      '/blog/a.md',
    ]);
  });

  it('treats a missing date as the oldest', () => {
    const sorted = sortByDateDesc([
      file('/blog/undated.md', {}),
      file('/blog/dated.md', { date: '2020-01-01' }),
    ]);

    expect(sorted.map((f) => f.filename)).toEqual([
      '/blog/dated.md',
      '/blog/undated.md',
    ]);
  });

  it('keeps equal dates in insertion order', () => {
    const sorted = sortByDateDesc([
      file('/blog/one.md', { date: '2020-01-01' }),
      file('/blog/two.md', { date: '2020-01-01' }),
    ]);

    expect(sorted.map((f) => f.filename)).toEqual([
      '/blog/one.md',
      '/blog/two.md',
    ]);
  });

  it('does not mutate the input array', () => {
    const input = [
      file('/blog/a.md', { date: '2020-01-01' }),
      file('/blog/b.md', { date: '2022-01-01' }),
    ];
    const order = input.map((f) => f.filename);

    sortByDateDesc(input);

    expect(input.map((f) => f.filename)).toEqual(order);
  });
});

describe('readingTime', () => {
  it('returns 1 for non-string content', () => {
    expect(readingTime(undefined)).toBe(1);
    expect(readingTime({})).toBe(1);
  });

  it('returns 1 for empty or whitespace-only content', () => {
    expect(readingTime('')).toBe(1);
    expect(readingTime('   \n\t  ')).toBe(1);
  });

  it('rounds 200 words to 1 minute', () => {
    expect(readingTime(Array(200).fill('word').join(' '))).toBe(1);
  });

  it('rounds 400 words to 2 minutes', () => {
    expect(readingTime(Array(400).fill('word').join(' '))).toBe(2);
  });

  it('never drops below 1 minute for short posts', () => {
    expect(readingTime('a b c')).toBe(1);
  });
});
