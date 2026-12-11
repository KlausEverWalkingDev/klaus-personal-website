import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'front-matter';
import { defineEventHandler, setHeader } from 'h3';

const SITE_URL = 'https://klaus.devcaminhante.org';
const FEED_TITLE = 'Klaus Ferreira — Blog';
const FEED_DESCRIPTION = 'Posts de Klaus Ferreira sobre desenvolvimento, Linux e a vida de dev.';

interface FeedPost {
  title: string;
  slug: string;
  date?: string;
  description?: string;
}

const ENTITIES: Record<string, string> = {
  '<': '&lt;',
  '>': '&gt;',
  '&': '&amp;',
  "'": '&apos;',
  '"': '&quot;',
};

function escapeXml(value: string): string {
  return value.replace(/[<>&'"]/g, (char) => ENTITIES[char]);
}

function loadPosts(): FeedPost[] {
  const directory = join(process.cwd(), 'src/content/blog');

  let files: string[];
  try {
    files = readdirSync(directory).filter((file) => file.endsWith('.md'));
  } catch {
    // The source folder is only present at build/prerender time.
    return [];
  }

  return files
    .map((file) => {
      const fallback = file.replace(/\.md$/, '');
      const { attributes } = matter<Partial<FeedPost>>(
        readFileSync(join(directory, file), 'utf8'),
      );

      return {
        title: attributes.title ?? fallback,
        slug: attributes.slug ?? fallback,
        date: attributes.date,
        description: attributes.description,
      };
    })
    .sort((a, b) => ((a.date ?? '') < (b.date ?? '') ? 1 : -1));
}

export default defineEventHandler((event) => {
  const items = loadPosts()
    .map((post) => {
      const url = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
      const pubDate = post.date
        ? new Date(`${post.date}T12:00:00Z`).toUTCString()
        : new Date(0).toUTCString();

      return [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <description>${escapeXml(post.description ?? '')}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8');

  return `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
      <channel>
        <title>${escapeXml(FEED_TITLE)}</title>
        <link>${SITE_URL}/</link>
        <description>${escapeXml(FEED_DESCRIPTION)}</description>
        <language>pt-BR</language>
        <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
        <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
        ${items}
      </channel>
    </rss>`;
});
