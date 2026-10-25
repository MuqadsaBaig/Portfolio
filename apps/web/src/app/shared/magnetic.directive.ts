import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';

@Directive({ selector: '[appMagnetic]', standalone: true })
export class MagneticDirective implements OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private move?: (event: PointerEvent) => void;
  private leave?: () => void;
  constructor() {
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
      const node = this.element.nativeElement;
      this.move = (event) => { const bounds = node.getBoundingClientRect(); gsap.to(node, { x: (event.clientX - bounds.left - bounds.width / 2) * .18, y: (event.clientY - bounds.top - bounds.height / 2) * .18, duration: .35, ease: 'power2.out' }); };
      this.leave = () => gsap.to(node, { x: 0, y: 0, duration: .55, ease: 'elastic.out(1,.45)' });
      node.addEventListener('pointermove', this.move); node.addEventListener('pointerleave', this.leave);
    });
  }
  ngOnDestroy() { const node = this.element.nativeElement; if (this.move) node.removeEventListener('pointermove', this.move); if (this.leave) node.removeEventListener('pointerleave', this.leave); gsap.killTweensOf(node); }
}
