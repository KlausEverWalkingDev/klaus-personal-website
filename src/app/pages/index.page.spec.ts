import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import type { PostAttributes } from '../post-attributes.type';

/**
 * `injectContentFiles()` reads a non-public injection token that holds the
 * build-time content list, so it is stubbed here. The filter and sort logic it
 * feeds into is covered directly in `post-utils.spec.ts`; this spec checks that
 * the page renders whatever that logic returns.
 */
const contentFiles = vi.hoisted(() => ({ current: [] as unknown[] }));

vi.mock('@analogjs/content', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@analogjs/content')>()),
  injectContentFiles: (filterFn?: (file: unknown) => boolean) =>
    filterFn ? contentFiles.current.filter(filterFn) : contentFiles.current,
}));

const post = (filename: string, attributes: Partial<PostAttributes>) => ({
  filename,
  slug: attributes.slug ?? '',
  attributes,
  content: '',
});

const { default: Home } = await import('./index.page');

describe('Home page', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('lists only blog posts, newest first', () => {
    contentFiles.current = [
      post('/repo/src/content/blog/old.md', {
        title: 'Old post',
        slug: 'old',
        date: '2020-01-01',
        description: 'oldest',
      }),
      post('/repo/src/content/blog/new.md', {
        title: 'New post',
        slug: 'new',
        date: '2022-01-01',
        description: 'newest',
      }),
      post('/repo/src/content/pages/about.md', {
        title: 'About',
        slug: 'about',
        date: '2023-01-01',
      }),
    ];

    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    const titles = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.post-title'),
    ).map((el) => el.textContent?.trim());

    expect(titles).toEqual(['New post', 'Old post']);
  });

  it('links each post to its slug', () => {
    contentFiles.current = [
      post('/repo/src/content/blog/a.md', {
        title: 'A',
        slug: 'a',
        date: '2021-01-01',
      }),
    ];

    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    const hrefs = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.post-row a'),
    ).map((el) => el.getAttribute('href'));

    expect(hrefs).toEqual(['/blog/a']);
  });

  it('renders the hero heading and calls to action', () => {
    contentFiles.current = [];

    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('h1')?.textContent).toContain('Klaus Ferreira');
    expect(host.querySelectorAll('.actions a').length).toBe(2);
  });
});
