import { RouteMeta } from '@analogjs/router';
import { injectResponse } from '@analogjs/router/tokens';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export const routeMeta: RouteMeta = {
  title: 'Página não encontrada · Klaus Ferreira',
};

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="shell not-found">
      <p class="term">
        <span class="term-prompt">klaus&#64;dev:~$</span> cat /dev/null
      </p>
      <h1>404</h1>
      <p class="lede">
        Esse caminho não existe — ou existiu e mudou de lugar.
      </p>
        
      <p><a class="btn btn--solid" routerLink="/">voltar para o início</a></p>
    </div>
  `,
})
export default class NotFound {
  constructor() {
    // During server rendering, answer with a real 404 instead of a 200.
    // `injectResponse()` is null in the browser.
    const response = injectResponse();

    if (response) {
      response.statusCode = 404;
    }
  }
}

