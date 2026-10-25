import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <main id="main-content" class="not-found-page shell">
      <div class="not-found-code" aria-hidden="true">404</div>
      <p class="eyebrow">Route not found</p>
      <h1>This path isn’t part of the system.</h1>
      <p>The page may have moved, or the address may be incomplete.</p>
      <div><a class="button primary" routerLink="/">Return home <span>↗</span></a><a class="text-link" routerLink="/" fragment="work">Explore projects</a></div>
    </main>
  `,
})
export class NotFoundComponent {}
