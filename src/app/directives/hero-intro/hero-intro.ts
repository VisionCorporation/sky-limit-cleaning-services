import { Directive, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';
import { CLEAR, Motion } from '../../services/motion/motion';

@Directive({ selector: '[appHeroIntro]' })
export class HeroIntro {
  private host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private motion = inject(Motion);
  private ctx?: gsap.Context;

  constructor() {
    afterNextRender(() => {
      if (!this.motion.canAnimate) return;
      this.motion.init();
      this.motion.run(() => {
        this.ctx = gsap.context(() => {
          const kids = Array.from(this.host.children) as HTMLElement[];
          kids.forEach(k => (k.style.transition = 'none'));
          gsap.fromTo(kids,
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, delay: 0.1, clearProps: CLEAR });
        }, this.host);
      });
    });
    inject(DestroyRef).onDestroy(() => this.ctx?.revert());
  }
}