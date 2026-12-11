import { appConfig } from './app.config';
import { config as serverConfig } from './app.config.server';

describe('appConfig', () => {
  it('registers application providers', () => {
    expect(Array.isArray(appConfig.providers)).toBe(true);
    expect(appConfig.providers.length).toBeGreaterThan(0);
  });
});

describe('server appConfig', () => {
  it('merges the browser providers with server rendering', () => {
    expect(serverConfig.providers.length).toBeGreaterThan(
      appConfig.providers.length,
    );
  });
});
