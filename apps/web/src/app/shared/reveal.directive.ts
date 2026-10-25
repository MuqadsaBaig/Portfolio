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
      this.animation = gsap.fromTo(node, { autoAlpha: 0, y: 48, scale: .985, filter: 'blur(9px)' }, {
        autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: .95, delay: this.revealDelay / 1000,
        ease: 'power3.out', clearProps: 'transform,opacity,visibility,filter',
        scrollTrigger: { trigger: node, start: 'top 88%', once: true },
      });
    });
  }
  ngOnDestroy() { this.animation?.scrollTrigger?.kill(); this.animation?.kill(); }
}
