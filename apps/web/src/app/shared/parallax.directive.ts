import { afterNextRender, Directive, ElementRef, OnDestroy, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Directive({ selector: '[appParallax]', standalone: true })
export class ParallaxDirective implements OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private animation?: gsap.core.Tween;
  constructor() {
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const node = this.element.nativeElement;
      this.animation = gsap.fromTo(node, { yPercent: -12 }, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: node.parentElement ?? node, start: 'top bottom', end: 'bottom top', scrub: .8 } });
    });
  }
  ngOnDestroy() { this.animation?.scrollTrigger?.kill(); this.animation?.kill(); }
}
