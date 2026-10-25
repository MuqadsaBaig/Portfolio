import { Component, ElementRef, OnDestroy, afterNextRender, viewChild } from '@angular/core';
import { gsap } from 'gsap';

@Component({ selector: 'app-custom-cursor', standalone: true, template: `<div #dot class="cursor-dot" aria-hidden="true"></div><div #ring class="cursor-ring" aria-hidden="true"><span #label></span></div>` })
export class CustomCursorComponent implements OnDestroy {
  private readonly dot = viewChild.required<ElementRef<HTMLElement>>('dot');
  private readonly ring = viewChild.required<ElementRef<HTMLElement>>('ring');
  private readonly label = viewChild.required<ElementRef<HTMLElement>>('label');
  private move?: (event: PointerEvent) => void;
  private over?: (event: PointerEvent) => void;
  constructor() {
    afterNextRender(() => {
      if (matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
      const dot = this.dot().nativeElement; const ring = this.ring().nativeElement; const label = this.label().nativeElement;
      document.body.classList.add('has-custom-cursor');
      const dotX = gsap.quickTo(dot, 'x', { duration: .08, ease: 'power3.out' }); const dotY = gsap.quickTo(dot, 'y', { duration: .08, ease: 'power3.out' });
      const ringX = gsap.quickTo(ring, 'x', { duration: .42, ease: 'power3.out' }); const ringY = gsap.quickTo(ring, 'y', { duration: .42, ease: 'power3.out' });
      this.move = (event) => { dotX(event.clientX); dotY(event.clientY); ringX(event.clientX); ringY(event.clientY); };
      this.over = (event) => { const target = (event.target as HTMLElement).closest<HTMLElement>('[data-cursor],a,button'); const text = target?.dataset['cursor'] ?? ''; label.textContent = text; ring.classList.toggle('interactive', Boolean(target)); ring.classList.toggle('labeled', Boolean(text)); };
      window.addEventListener('pointermove', this.move, { passive: true }); document.addEventListener('pointerover', this.over, { passive: true });
    });
  }
  ngOnDestroy() { if (this.move) window.removeEventListener('pointermove', this.move); if (this.over) document.removeEventListener('pointerover', this.over); document.body.classList.remove('has-custom-cursor'); gsap.killTweensOf([this.dot().nativeElement, this.ring().nativeElement]); }
}
