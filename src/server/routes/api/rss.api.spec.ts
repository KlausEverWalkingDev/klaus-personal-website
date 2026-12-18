import { createEvent } from 'h3';
import handler from '../rss.xml';
import apiHandler from './rss.xml';

function makeEvent() {
  const headers: Record<string, string | number> = {};
  const res = {
    statusCode: 200,
    writableEnded: false,
    headersSent: false,
    setHeader(name: string, value: string | number) {
      headers[name] = value;
    },
    getHeader(name: string) {
      return headers[name];
    },
    end() {
      res.writableEnded = true;
    },
  };
  const req = { method: 'GET', url: '/rss.xml', headers: {} };
  return { event: createEvent(req as never, res as never), headers };
}

/** Tests the canonical handler directly (same as rss.xml.spec.ts). */
describe('rss.xml canonical handler', () => {
  it('sets the RSS content type', async () => {
    const { event, headers } = makeEvent();

    await handler(event);

    expect(headers['content-type']).toBe('application/rss+xml; charset=utf-8');
  });

  it('renders a valid RSS 2.0 document', async () => {
    const { event } = makeEvent();

    const xml = (await handler(event)) as string;

    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain('<channel>');
    expect(xml).toContain('<title>Klaus Ferreira — Blog</title>');
    expect(xml).toContain('<atom:link href="https://klaus.devcaminhante.org/rss.xml"');
  });

  it('lists the markdown posts from src/content/blog', async () => {
    const { event } = makeEvent();

    const xml = (await handler(event)) as string;

    expect(xml).toContain(
      '<link>https://klaus.devcaminhante.org/blog/ola-mundo</link>',
    );
    expect(xml).toContain(
      '<link>https://klaus.devcaminhante.org/blog/dando-um-sinal-de-vida</link>',
    );
  });
});

/** Tests the API‑shim re‑export. */
describe('rss.xml api shim', () => {
  it('exposes the same handler as the canonical route', async () => {
    const { event, headers } = makeEvent();

    await apiHandler(event);

    expect(headers['content-type']).toBe('application/rss+xml; charset=utf-8');
  });

  it('renders a valid RSS 2.0 document through the shim', async () => {
    const { event } = makeEvent();

    const xml = (await apiHandler(event)) as string;

    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain('<channel>');
    expect(xml).toContain('<title>Klaus Ferreira — Blog</title>');
    expect(xml).toContain('<atom:link href="https://klaus.devcaminhante.org/rss.xml"');
  });
});
