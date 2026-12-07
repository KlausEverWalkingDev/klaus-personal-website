import { injectContent, MarkdownComponent } from '@analogjs/content';
import { injectResponse } from '@analogjs/router/tokens';
import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { map, Observable, tap } from 'rxjs';

import { DatePtPipe } from '../../date.pipe';
import type {PostAttributes} from '../../post-attributes.type';
import { readingTime } from '../../post-utils';

type PostView = {
  title: string;
  date: string;
  description: string;
  content: string | object | null | undefined;
  found: boolean;
}

@Component({
  selector: 'app-blog-post',
  imports: [AsyncPipe, MarkdownComponent, RouterLink, DatePtPipe],
  template: `
    <article class="shell post">
      <a class="back" routerLink="/blog">← ~/blog</a>

      @if (post$ | async; as post) {
        @if (post.found) {
          <header class="post-head">
            <h1>{{ post.title }}</h1>
            <p class="post-meta">
              <time [attr.datetime]="post.date">{{ post.date | datePt }}</time>
              <span aria-hidden="true">·</span>
              <span>{{ minutes(post.content) }} min de leitura</span>
            </p>
          </header>

          <div class="prose">
            <analog-markdown [content]="post.content" />
          </div>
        } @else {
          <header class="post-head">
            <h1>Post não encontrado</h1>
          </header>
            
          <p class="prose">
            Esse post não existe ou foi removido.
            <a routerLink="/blog">Ver todos os posts</a>.
          </p>
        }
      }

      <footer class="post-foot">
        <a class="back" routerLink="/blog">← voltar para o blog</a>
      </footer>
    </article>
  `,
})
export default class BlogPost {
  private readonly documentTitle = inject(Title);
  private readonly meta = inject(Meta);
  private readonly response = injectResponse();
  readonly post$: Observable<PostView> = injectContent<PostAttributes>({
    param: 'slug',
    subdirectory: 'blog',
  }).pipe(
    map((post) => {
      const attributes = (post.attributes ?? {}) as Partial<PostAttributes>;

      return {
        title: attributes.title ?? '',
        date: attributes.date ?? '',
        description: attributes.description ?? '',
        content: post.content,
        found: Boolean(attributes.title),
      };
    }),
    tap((post) => {
      if (!post.found) {
        this.documentTitle.setTitle('Post não encontrado · Klaus Ferreira');
        this.meta.updateTag({ name: 'robots', content: 'noindex' });

        if (this.response) {
          this.response.statusCode = 404;
        }

        return;
      }

      this.documentTitle.setTitle(`${post.title} · Klaus Ferreira`);
      this.meta.updateTag({ property: 'og:type', content: 'article' });
      this.meta.updateTag({ property: 'og:title', content: post.title });
      this.meta.updateTag({ name: 'description', content: post.description });
      this.meta.updateTag({
        property: 'og:description',
        content: post.description,
      });
      this.meta.removeTag('name="robots"');

      if (post.date) {
        this.meta.updateTag({
          property: 'article:published_time',
          content: post.date,
        });
      }
    }),
  );

  minutes(content: unknown): number {
    return readingTime(content);
  }
}
