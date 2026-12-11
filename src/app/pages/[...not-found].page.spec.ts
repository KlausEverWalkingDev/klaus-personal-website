import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

const state = vi.hoisted(() => ({
  response: null as { statusCode: number } | null,
}));

vi.mock('@analogjs/router/tokens', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@analogjs/router/tokens')>()),
  injectResponse: () => state.response,
}));

const { default: NotFound } = await import('./[...not-found].page');

describe('Not found page', () => {
  beforeEach(async () => {
    state.response = null;

    await TestBed.configureTestingModule({
      imports: [NotFound],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders a 404 message and a way back home', () => {
    const fixture = TestBed.createComponent(NotFound);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('h1')?.textContent).toContain('404');
    expect(host.querySelector('a.btn')?.getAttribute('href')).toBe('/');
  });

  it('answers 404 during server rendering', () => {
    state.response = { statusCode: 200 };

    TestBed.createComponent(NotFound);

    expect(state.response.statusCode).toBe(404);
  });

  it('leaves the browser untouched when there is no response', () => {
    state.response = null;

    TestBed.createComponent(NotFound);

    expect(state.response).toBeNull();
  });
});
