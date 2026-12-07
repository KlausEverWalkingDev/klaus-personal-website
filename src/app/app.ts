import { isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  template: `
    <a class="skip-link" href="#main">Pular para o conteúdo</a>

    <header class="site-header">
      <div class="shell header-inner">
        <a class="brand" routerLink="/" aria-label="Klaus Ferreira — início">
          <span class="brand-user">klaus</span>
          <span class="brand-at" aria-hidden="true">&#64;</span>
          <span class="brand-host">dev</span>
          <span class="brand-cursor" aria-hidden="true"></span>
        </a>

        <nav class="nav" aria-label="Navegação principal">
          <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">~/</a>
          <a routerLink="/blog" routerLinkActive="is-active">~/blog</a>
          <a routerLink="/about" routerLinkActive="is-active">~/about</a>
          <a class="nav-rss" href="/rss.xml" aria-label="Feed RSS">rss</a>
          <button type="button"
                  class="theme-toggle"
                  (click)="toggleTheme()"
                  aria-label="Alternar entre tema claro e escuro">
            <span class="theme-icon theme-icon--dark" aria-hidden="true">☾</span>
            <span class="theme-icon theme-icon--light" aria-hidden="true">☀</span>
          </button>
        </nav>
      </div>
    </header>

    <main id="main" class="site-main">
      <router-outlet />
    </main>

    <footer class="site-footer">
      <div class="shell footer-inner">
        <p class="footer-copy">© {{ year }} Klaus Ferreira</p>
        <p class="footer-meta">
          <a href="https://github.com/KlausEverWalkingDev" target="_blank" rel="noopener">github</a>
          <span aria-hidden="true">·</span>
          <a href="https://devcaminhante.org" target="_blank" rel="noopener">devcaminhante</a>
          <span aria-hidden="true">·</span>
          <span>Angular + AnalogJS</span>
        </p>
      </div>
    </footer>
  `,
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);
  readonly year = new Date().getFullYear();

  toggleTheme(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';

    root.setAttribute('data-theme', next);
    root.style.colorScheme = next;

    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be unavailable (private mode); the toggle still works
      // for the current page view.
    }
  }
}
