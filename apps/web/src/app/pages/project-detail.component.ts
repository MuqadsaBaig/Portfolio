import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { PROJECTS } from '../data/portfolio.data';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  standalone: true,
  imports: [RouterLink, RevealDirective],
  template: `
    <main id="main-content" class="case-study shell">
      @if (project(); as item) {
        <a routerLink="/" fragment="work" class="back-link">← All projects</a>
        <header class="case-header" [style.--accent]="item.accent">
          <p class="eyebrow">{{ item.eyebrow }}</p>
          <h1>{{ item.title }}</h1>
          <p>{{ item.summary }}</p>
          <div class="tag-list">@for (technology of item.technologies; track technology) { <span>{{ technology }}</span> }</div>
        </header>
        @if (item.imageUrl) {
          <figure class="case-preview" appReveal>
            <div class="window-bar"><i></i><i></i><i></i><span>{{ item.slug }} / interface preview</span></div>
            <img [src]="item.imageUrl" [alt]="item.title + ' dashboard interface'">
          </figure>
        }
        <section class="case-overview" appReveal>
          <div><span>Challenge</span><h2>The product problem</h2></div>
          <p>{{ item.problem }}</p>
        </section>
        <section class="architecture-card" aria-labelledby="architecture-title" appReveal>
          <div class="architecture-heading"><span>System view</span><h2 id="architecture-title">Architecture workflow</h2><p>A portfolio-level abstraction based only on the technologies described in the résumé; no private implementation details are shown.</p></div>
          <div class="architecture-flow">
            @for (node of item.architecture; track node; let last = $last; let index = $index) {
              <div class="architecture-node" appReveal [revealDelay]="index * 70"><small>0{{ index + 1 }}</small><strong>{{ node }}</strong></div>
              @if (!last) { <span class="flow-arrow" aria-hidden="true">→</span> }
            }
          </div>
        </section>
        <section class="case-contribution" appReveal>
          <div><span>Contribution</span><h2>What I built</h2></div>
          <ol>@for (point of item.contribution; track point; let index = $index) { <li><b>0{{ index + 1 }}</b><p>{{ point }}</p></li> }</ol>
        </section>
        <aside class="case-note">
          <span>Asset note</span><p>{{ item.imageUrl ? 'The interface preview above was supplied for this portfolio. Private implementation details and source code remain excluded.' : 'Public screenshots, repository links, and demos have not been supplied. This presentation intentionally avoids confidential product assets and private source code.' }}</p>
        </aside>
        <nav class="case-next" aria-label="Project navigation"><p>Continue exploring</p><a routerLink="/" fragment="work">View all selected work <span>↗</span></a></nav>
      } @else {
        <div class="not-found"><p>404 / Project</p><h1>This case study doesn’t exist.</h1><a routerLink="/">Return home</a></div>
      }
    </main>
  `,
})
export class ProjectDetailComponent {
  private readonly route = inject(ActivatedRoute);
  readonly project = computed(() => PROJECTS.find((project) => project.slug === this.route.snapshot.paramMap.get('slug')));
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  constructor() {
    const item = this.project();
    if (!item) return;
    this.title.setTitle(`${item.title} case study — Muqadsa Nawaz`);
    this.meta.updateTag({ name: 'description', content: item.summary });
    this.meta.updateTag({ property: 'og:title', content: `${item.title} — Muqadsa Nawaz` });
    this.meta.updateTag({ property: 'og:description', content: item.summary });
  }
}
