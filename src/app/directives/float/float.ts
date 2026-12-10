import { Directive, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';
import { Motion } from '../../services/motion/motion';

@Directive({ selector: '[appFloat]' })
export class Float {
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private motion = inject(Motion);
  private ctx?: gsap.Context;

  constructor() {
    afterNextRender(() => {
      if (!this.motion.canAnimate) return;
      this.motion.init();
      this.motion.run(() => {
        this.ctx = gsap.context(() => {
          gsap.to(this.el, {
            y: 'random(-16, 16)', x: 'random(-10, 10)',
            duration: 'random(4, 7)', ease: 'sine.inOut',
            repeat: -1, yoyo: true,
            scrollTrigger: { trigger: this.el, toggleActions: 'play pause resume pause' },
          });
        }, this.el);
      });
    });
    inject(DestroyRef).onDestroy(() => this.ctx?.revert());
  }
}