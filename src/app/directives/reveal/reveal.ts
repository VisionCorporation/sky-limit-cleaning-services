import { Directive, DestroyRef, ElementRef, afterNextRender, inject, input, numberAttribute } from '@angular/core';
import { gsap } from 'gsap';
import { CLEAR, Motion } from '../../services/motion/motion';


type Variant = 'up' | 'left' | 'right' | 'scale' | 'fade';
const FROM: Record<Variant, gsap.TweenVars> = {
  up: { y: 40 }, left: { x: -40 }, right: { x: 40 },
  scale: { scale: 0.94, y: 20 }, fade: {},
};

@Directive({ selector: '[appReveal]' })
export class Reveal {
  readonly variant = input<Variant | ''>('up', { alias: 'appReveal' });
  readonly revealDelay = input(0, { transform: numberAttribute });

  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private motion = inject(Motion);
  private ctx?: gsap.Context;

  constructor() {
    afterNextRender(() => {
      if (!this.motion.canAnimate) return;
      this.motion.init();
      this.motion.run(() => {
        this.ctx = gsap.context(() => {
          this.el.style.transition = 'none'; // stop Tailwind transitions fighting GSAP
          gsap.fromTo(
            this.el,
            { opacity: 0, ...FROM[this.variant() || 'up'] },
            {
              opacity: 1, x: 0, y: 0, scale: 1,
              duration: 0.9, delay: this.revealDelay(),
              clearProps: CLEAR, // gives hover effects back afterwards
              scrollTrigger: { trigger: this.el, start: 'top 88%', once: true },
            }
          );
        }, this.el);
      });
    });
    inject(DestroyRef).onDestroy(() => this.ctx?.revert());
  }
}