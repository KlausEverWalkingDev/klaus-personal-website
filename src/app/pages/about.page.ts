import { RouteMeta } from '@analogjs/router';
import { Component } from '@angular/core';

export const routeMeta: RouteMeta = {
  title: 'Sobre · Klaus Ferreira',
  meta: [
    {
      name: 'description',
      content:
        'Quem é Klaus Ferreira: desenvolvedor Java & Angular, analista de sistemas e criador do DevCaminhante.',
    },
  ],
};

@Component({
  selector: 'app-about',
  template: `
    <div class="shell">
      <header class="page-head">
        <p class="term">
          <span class="term-prompt">klaus&#64;dev:~$</span> cat ~/about.md
        </p>
          
        <h1>Sobre</h1>
      </header>

      <div class="prose">
        <p>
          Olá! Sou <strong>Klaus Ferreira</strong>, desenvolvedor <strong>Java &amp; Angular</strong> 
          e analista de desenvolvimento e sistemas, de Blumenau, Santa Catarina.
        </p>

        <p>
          Sou criador do <a href="https://devcaminhante.org" target="_blank" rel="noopener">DevCaminhante</a>, uma 
          comunidade brasileira de programação feita para acolher quem está começando e para trocar ideias com quem 
          já está na estrada.
        </p>

        <h2>Trajetória</h2>
        <p>
          A coisa ficou séria quando entrei num curso profissionalizante gratuito voltado para moradores de Blumenau e 
          região. Ali vieram as bases de Java, JavaScript e PostgreSQL, junto de práticas de mercado como metodologias 
          ágeis — e, do lado humano, também inglês, desenvolvimento humano e planejamento financeiro.
        </p>

        <p>
          O curso terminou em fevereiro de 2021 e, no mês seguinte, comecei um estágio na área. Desde então, sigo 
          estudando — inclusive Análise e Desenvolvimento de Sistemas — e aprendendo na prática o que nenhum tutorial 
          entrega de graça.
        </p>

        <h2>Como eu trabalho</h2>
        <p>
          Gosto de entender o problema por inteiro antes de escrever a primeira linha: sistema, dados, usuário e o time.
            No dia a dia, Java e Angular são a casa; no tempo livre, gosto de mexer no Linux (Arch é o preferido), 
          testar distribuições imutáveis e organizar o ambiente de desenvolvimento até ele virar algo que eu possa 
          reconstruir do zero sem sustos.
        </p>

        <h2>Onde me encontrar</h2>
        <ul class="link-list">
          <li>
            <a href="https://github.com/KlausEverWalkingDev" target="_blank" rel="noopener">
              GitHub · KlausEverWalkingDev
            </a>
          </li>
          <li>
            <a href="https://devcaminhante.org" target="_blank" rel="noopener">
              DevCaminhante — site oficial</a>
          </li>
          <li>
            <a href="https://t.me/DevCaminhante" target="_blank" rel="noopener">
              Grupo da DevCaminhante no Telegram
            </a>
          </li>
        </ul>
      </div>
    </div>
  `,
})
export default class About {}
