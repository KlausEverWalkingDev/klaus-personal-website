import { createEvent } from 'h3';

import handler from './posts/[id]';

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
  const req = { method: 'GET', url: '/posts/2020-07-14-ola-mundo', headers: {} };

  const event = createEvent(req as never, res as never);
  event.context.params = params;

  return { event, res, headers };
}

describe('/posts/:id redirect route', () => {
  it('redirects a legacy post URL to /blog/:id with 301', async () => {
    const { event, res, headers } = makeEvent({
      id: '2020-07-14-ola-mundo',
    });

    await handler(event);

    expect(res.statusCode).toBe(301);
    expect(headers['location']).toBe('/blog/2020-07-14-ola-mundo');
  });

  it('percent-encodes ids that need it', async () => {
    const { event, headers } = makeEvent({ id: 'a b/c' });

    await handler(event);

    expect(headers['location']).toBe('/blog/a%20b%2Fc');
  });

  it('falls back to an empty id when the route param is missing', async () => {
    const { event, headers } = makeEvent();

    await handler(event);

    expect(headers['location']).toBe('/blog/');
  });
});
