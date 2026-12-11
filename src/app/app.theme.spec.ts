import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { App } from './app';

describe('App theme toggle', () => {
  const setup = async (platformId: string) => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), { provide: PLATFORM_ID, useValue: platformId }],
    }).compileComponents();

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    return fixture;
  };

  const clearRoot = () => {
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.style.colorScheme = '';
    localStorage.clear();
  };

  beforeEach(clearRoot);
  afterEach(clearRoot);

  it('switches to light and persists the choice', async () => {
    const fixture = await setup('browser');

    fixture.componentInstance.toggleTheme();

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.documentElement.style.colorScheme).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('switches back to dark on a second call', async () => {
    const fixture = await setup('browser');

    fixture.componentInstance.toggleTheme();
    fixture.componentInstance.toggleTheme();

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('does nothing when not running in the browser', async () => {
    const fixture = await setup('server');

    fixture.componentInstance.toggleTheme();

    expect(document.documentElement.getAttribute('data-theme')).toBeNull();
    expect(localStorage.getItem('theme')).toBeNull();
  });

  it('still toggles when localStorage throws', async () => {
    const fixture = await setup('browser');
    const setItem = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('storage unavailable');
      });

    expect(() => fixture.componentInstance.toggleTheme()).not.toThrow();
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    setItem.mockRestore();
  });

  it('renders the current year in the footer', async () => {
    const fixture = await setup('browser');

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      String(new Date().getFullYear()),
    );
  });
});
