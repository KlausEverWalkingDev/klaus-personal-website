import { TestBed } from '@angular/core/testing';

import About from './about.page';

describe('About page', () => {
  it('renders the about content', async () => {
    await TestBed.configureTestingModule({ imports: [About] }).compileComponents();

    const fixture = TestBed.createComponent(About);
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain('Sobre');
    expect(text).toContain('Klaus Ferreira');
    expect(text).toContain('Trajetória');
  });

  it('links to external profiles with safe rel', async () => {
    await TestBed.configureTestingModule({ imports: [About] }).compileComponents();

    const fixture = TestBed.createComponent(About);
    fixture.detectChanges();

    const links = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('a[target="_blank"]'),
    );

    expect(links.length).toBeGreaterThan(0);
    links.forEach((link) => {
      expect(link.getAttribute('rel')).toContain('noopener');
    });
  });
});
