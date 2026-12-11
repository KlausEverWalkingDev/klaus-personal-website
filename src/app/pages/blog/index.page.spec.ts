import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import type { PostAttributes } from '../../post-attributes.type';

/**
 * See `index.page.spec.ts`: `injectContentFiles()` uses a non-public token, so
 * it is stubbed and the filter/sort logic is covered in `post-utils.spec.ts`.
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

const { default: Blog } = await import('./index.page');

describe('Blog list page', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Blog],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders posts newest first', () => {
    contentFiles.current = [
      post('/repo/src/content/blog/a.md', {
        title: 'A',
        slug: 'a',
        date: '2021-01-01',
        description: 'first',
      }),
      post('/repo/src/content/blog/b.md', {
        title: 'B',
        slug: 'b',
        date: '2023-01-01',
        description: 'second',
      }),
    ];

    const fixture = TestBed.createComponent(Blog);
    fixture.detectChanges();

    const titles = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.post-title'),
    ).map((el) => el.textContent?.trim());

    expect(titles).toEqual(['B', 'A']);
  });

  it('renders the page heading', () => {
    contentFiles.current = [];

    const fixture = TestBed.createComponent(Blog);
    fixture.detectChanges();

    expect(
      (fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent,
    ).toContain('Blog');
  });
});
