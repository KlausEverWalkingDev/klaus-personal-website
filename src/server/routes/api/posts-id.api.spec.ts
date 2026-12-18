import { createEvent } from 'h3';
import handler from '../posts/[id]';
import apiHandler from './posts/[id]';

function makeEvent(params: Record<string, string> = {}) {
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
  const req = { method: 'GET', url: '/posts/ola-mundo', headers: {} };

  const event = createEvent(req as never, res as never);
  event.context.params = params;

  return { event, headers };
}

describe('posts/[id] canonical handler', () => {
  it('redirects a legacy post URL to /blog/:id with 301', async () => {
    const { event, headers } = makeEvent({ id: 'ola-mundo' });

    await handler(event);

    expect(headers['location']).toBe('/blog/ola-mundo');
  });
});

describe('posts/[id] api shim', () => {
  it('exposes the same redirect handler as the canonical route', async () => {
    const { event, headers } = makeEvent({ id: 'ola-mundo' });

    await apiHandler(event);

    expect(headers['location']).toBe('/blog/ola-mundo');
  });
});
