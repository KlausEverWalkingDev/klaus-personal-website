import { injectContentFiles } from '@analogjs/content';
import { RouteMeta } from '@analogjs/router';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DatePtPipe } from '../../date.pipe';
import type {PostAttributes} from '../../post-attributes.type';
import { isBlogPost, sortByDateDesc } from '../../post-utils';

export const routeMeta: RouteMeta = {
  title: 'Blog · Klaus Ferreira',
  meta: [
    {
      name: 'description',
      content:
        'Posts de Klaus Ferreira sobre desenvolvimento, Linux e a vida de dev.',
    },
  ],
};

@Component({
  selector: 'app-blog',
  imports: [RouterLink, DatePtPipe],
  template: `
    <div class="shell">
      <header class="page-head">
        <p class="term">
          <span class="term-prompt">klaus&#64;dev:~$</span> 
          ls ~/blog
        </p>
        
        <h1>Blog</h1>
        <p class="lede">Do mais novo ao mais antigo.</p>
      </header>

      <ul class="post-list">
        @for (post of posts; track post.slug) {
          <li class="post-row">
            <a [routerLink]="['/blog', post.slug]">
              <time class="post-date" [attr.datetime]="post.attributes.date">{{post.attributes.date | datePt}}</time>
              <span class="post-title">{{ post.attributes.title }}</span>
              <span class="post-desc">{{ post.attributes.description }}</span>
            </a>
          </li>
        }
      </ul>
    </div>
  `,
})
export default class Blog {
  readonly posts = sortByDateDesc(
    injectContentFiles<PostAttributes>(isBlogPost),
  );
}
