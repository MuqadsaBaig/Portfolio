import { afterNextRender, Directive, ElementRef, Input, OnDestroy, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private animation?: gsap.core.Tween;
  @Input() revealDelay = 0;
  constructor() {
    afterNextRender(() => {
      const node = this.element.nativeElement;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.animation = gsap.fromTo(node, { autoAlpha: 0, y: 34 }, {
        autoAlpha: 1, y: 0, duration: .85, delay: this.revealDelay / 1000,
        ease: 'power3.out', clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: node, start: 'top 88%', once: true },
      });
    });
  }
  ngOnDestroy() { this.animation?.scrollTrigger?.kill(); this.animation?.kill(); }
}
