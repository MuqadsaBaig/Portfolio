import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';

@Directive({ selector: '[appTilt]', standalone: true })
export class TiltDirective implements OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private move?: (event: PointerEvent) => void;
  private leave?: () => void;
  constructor() {
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
      const node = this.element.nativeElement;
      gsap.set(node, { transformPerspective: 1000, transformStyle: 'preserve-3d' });
      this.move = (event) => { const bounds = node.getBoundingClientRect(); const x = (event.clientX - bounds.left) / bounds.width - .5; const y = (event.clientY - bounds.top) / bounds.height - .5; gsap.to(node, { rotateY: x * 7, rotateX: y * -7, duration: .55, ease: 'power2.out', transformOrigin: 'center' }); };
      this.leave = () => gsap.to(node, { rotateX: 0, rotateY: 0, duration: .8, ease: 'power3.out' });
      node.addEventListener('pointermove', this.move); node.addEventListener('pointerleave', this.leave);
    });
  }
  ngOnDestroy() { const node = this.element.nativeElement; if (this.move) node.removeEventListener('pointermove', this.move); if (this.leave) node.removeEventListener('pointerleave', this.leave); gsap.killTweensOf(node); }
}
