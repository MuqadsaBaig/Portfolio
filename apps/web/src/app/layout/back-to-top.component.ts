import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  template: `<button class="back-to-top" type="button" [class.visible]="visible()" [attr.aria-hidden]="!visible()" [attr.tabindex]="visible() ? 0 : -1" (click)="goTop()" aria-label="Back to top"><span>↑</span><small>Top</small></button>`,
})
export class BackToTopComponent {
  readonly visible = signal(false);
  @HostListener('window:scroll') onScroll() { this.visible.set(window.scrollY > 720); }
  goTop() { window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
}
