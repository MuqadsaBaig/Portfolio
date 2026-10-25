import { Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../data/site.config';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header">
      <a routerLink="/" class="brand" [attr.aria-label]="config.profile.name + ' home'"><span>{{ config.profile.initials }}</span><i></i></a>
      <button class="menu-button" type="button" (click)="toggle()" [class.active]="open()" [attr.aria-expanded]="open()" aria-controls="primary-navigation">
        <span class="sr-only">Toggle navigation</span><b></b><b></b>
      </button>
      <nav id="primary-navigation" [class.open]="open()" aria-label="Primary navigation">
        @for (item of config.navigation; track item.fragment) {
          <a routerLink="/" [fragment]="item.fragment" (click)="close()" [class.active]="activeSection() === item.fragment" [attr.aria-current]="activeSection() === item.fragment ? 'location' : null">{{ item.label }}</a>
        }
        <a [href]="config.profile.resumeUrl" class="nav-contact" download (click)="close()">Download résumé <span>↓</span></a>
      </nav>
      @if (open()) { <button class="nav-scrim" type="button" aria-label="Close navigation" (click)="close()"></button> }
    </header>
  `,
})
export class HeaderComponent {
  readonly config = SITE_CONFIG;
  readonly open = signal(false);
  readonly activeSection = signal('');

  @HostListener('window:scroll') onScroll() {
    const marker = window.scrollY + 180;
    let current = '';
    for (const item of this.config.navigation) {
      const section = document.getElementById(item.fragment);
      if (section && section.offsetTop <= marker) current = item.fragment;
    }
    this.activeSection.set(current);
  }
  @HostListener('document:keydown.escape') onEscape() { this.close(); }
  toggle() { this.open() ? this.close() : this.show(); }
  show() { this.open.set(true); document.body.classList.add('menu-open'); }
  close() { this.open.set(false); document.body.classList.remove('menu-open'); }
}
