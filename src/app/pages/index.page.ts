import { injectContentFiles } from '@analogjs/content';
import { RouteMeta } from '@analogjs/router';
import {NgOptimizedImage} from "@angular/common";
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DatePtPipe } from '../date.pipe';
import type { PostAttributes } from '../post-attributes.type';
import { isBlogPost, sortByDateDesc } from '../post-utils';

export const routeMeta: RouteMeta = {
  title: 'Klaus Ferreira — Desenvolvedor Java & Angular',
  meta: [
    {
      name: 'description',
      content:
        'Site pessoal de Klaus Ferreira, desenvolvedor Java & Angular e criador do DevCaminhante. Blog, projetos e ' +
        'notas sobre desenvolvimento.',
    },
  ],
};

@Component({
  selector: 'app-home',
  imports: [RouterLink, DatePtPipe, NgOptimizedImage],
  template: `
    <div class="shell">
      <section class="hero">
        <div class="hero-avatar">
          <img ngSrc="/images/klaus.jpg" width="400" height="400" alt="Retrato de Klaus Ferreira"/>
        </div>

        <div class="hero-body">
          <p class="term">
            <span class="term-prompt">klaus&#64;dev:~$</span> whoami
            <span class="caret" aria-hidden="true"></span>
          </p>

          <h1>Klaus Ferreira</h1>

          <p class="role"> Java &amp; Angular Developer · Analista de Desenvolvimento e Sistemas</p>

          <p class="lede">
            Criador do <a href="https://devcaminhante.org" target="_blank" rel="noopener">DevCaminhante</a>, 
            comunidade brasileira de programação. Escrevo aqui sobre o que aprendo no caminho de dev.
          </p>

          <div class="actions">
            <a class="btn btn--solid" routerLink="/blog">ler o blog</a>
            <a class="btn" routerLink="/about">sobre mim</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>
            <span class="term-prompt">~/</span>
            blog
          </h2>
          
          <a class="section-more" routerLink="/blog">ver todos →</a>
        </div>

        <ul class="post-list">
          @for (post of posts; track post.slug) {
            <li class="post-row">
              <a [routerLink]="['/blog', post.slug]">
                <time class="post-date" [attr.datetime]="post.attributes.date">
                  {{ post.attributes.date | datePt }}
                </time>
                  
                <span class="post-title">{{ post.attributes.title }}</span>
                <span class="post-desc">{{ post.attributes.description }}</span>
              </a>
            </li>
          }
        </ul>
      </section>
    </div>
  `,
})
export default class Home {
  readonly posts = sortByDateDesc(injectContentFiles<PostAttributes>(isBlogPost));
}
