import { ContentRenderer, NoopContentRenderer, provideContent } from '@analogjs/content';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

const state = vi.hoisted(() => ({
  post: null as unknown,
  response: null as { statusCode: number } | null,
}));

/**
 * `injectContent()` resolves the post through a build-time content map, so it is
 * stubbed here; the reading-time helper it feeds into is covered directly in
 * `post-utils.spec.ts`. These specs check the metadata/404 side effects and the
 * two render branches.
 */
vi.mock('@analogjs/content', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@analogjs/content')>()),
  injectContent: () => of(state.post),
}));

vi.mock('@analogjs/router/tokens', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@analogjs/router/tokens')>()),
  injectResponse: () => state.response,
}));

import { of } from 'rxjs';

const { default: BlogPost } = await import('./[slug].page');

describe('Blog post page', () => {
  beforeEach(async () => {
    state.post = {
      attributes: {
        title: 'Olá, mundo!',
        slug: 'ola-mundo',
        date: '2020-07-14',
        description: 'Primeiro post.',
      },
      content: '<p>Olá!</p>',
    };
    state.response = null;

    await TestBed.configureTestingModule({
      imports: [BlogPost],
      providers: [
        provideRouter([]),
        provideContent({ provide: ContentRenderer, useClass: NoopContentRenderer }),
      ],
    }).compileComponents();
  });

  it('renders the title, date and reading time', () => {
    const fixture = TestBed.createComponent(BlogPost);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('h1')?.textContent).toContain('Olá, mundo!');
    expect(host.querySelector('time')?.textContent).toContain(
      '14 de julho de 2020',
    );
    expect(host.textContent).toContain('min de leitura');
  });

  it('sets the document title from the post', () => {
    const fixture = TestBed.createComponent(BlogPost);
    fixture.detectChanges();

    expect(TestBed.inject(Title).getTitle()).toBe(
      'Olá, mundo! · Klaus Ferreira',
    );
  });

  it('publishes article meta tags', () => {
    const fixture = TestBed.createComponent(BlogPost);
    fixture.detectChanges();

    const meta = TestBed.inject(Meta);

    expect(meta.getTag('property="og:type"')?.content).toBe('article');
    expect(meta.getTag('property="og:title"')?.content).toBe('Olá, mundo!');
    expect(meta.getTag('name="description"')?.content).toBe('Primeiro post.');
    expect(meta.getTag('property="article:published_time"')?.content).toBe(
      '2020-07-14',
    );
  });

  it('exposes reading minutes through minutes()', () => {
    const fixture = TestBed.createComponent(BlogPost);

    expect(fixture.componentInstance.minutes('a b c')).toBe(1);
    expect(fixture.componentInstance.minutes(undefined)).toBe(1);
  });

  describe('when the post does not exist', () => {
    beforeEach(() => {
      state.post = { attributes: {}, content: null };
    });

    it('renders the not-found branch', () => {
      const fixture = TestBed.createComponent(BlogPost);
      fixture.detectChanges();

      expect(
        (fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent,
      ).toContain('Post não encontrado');
    });

    it('marks the page noindex and retitles it', () => {
      const fixture = TestBed.createComponent(BlogPost);
      fixture.detectChanges();

      const meta = TestBed.inject(Meta);

      expect(TestBed.inject(Title).getTitle()).toBe(
        'Post não encontrado · Klaus Ferreira',
      );
      expect(meta.getTag('name="robots"')?.content).toBe('noindex');
    });

    it('answers 404 during server rendering', () => {
      state.response = { statusCode: 200 };

      const fixture = TestBed.createComponent(BlogPost);
      fixture.detectChanges();

      expect(state.response.statusCode).toBe(404);
    });

    it('does nothing when there is no response (browser)', () => {
      state.response = null;

      const fixture = TestBed.createComponent(BlogPost);
      fixture.detectChanges();

      expect(state.response).toBeNull();
    });
  });
});
