import { Directive, DestroyRef, ElementRef, afterNextRender, inject, input, numberAttribute } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CLEAR, Motion } from '../../services/motion/motion';

@Directive({ selector: '[appStagger]' })
export class Stagger {
  readonly selector = input('', { alias: 'appStagger' }); // optional: animate matches instead of direct children
  readonly each = input(0.08, { alias: 'staggerEach', transform: numberAttribute });

  private host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private motion = inject(Motion);
  private seen = new WeakSet<Element>();
  private ctx?: gsap.Context;
  private observer?: MutationObserver;

  constructor() {
    afterNextRender(() => {
      if (!this.motion.canAnimate) return;
      this.motion.init();
      this.motion.run(() => {
        this.ctx = gsap.context(() => {
          this.prepare();
          this.observer = new MutationObserver(() => this.ctx?.add(() => this.prepare()));
          this.observer.observe(this.host, { childList: true });
        }, this.host);
      });
    });
    inject(DestroyRef).onDestroy(() => {
      this.observer?.disconnect();
      this.ctx?.revert();
    });
  }

  private prepare() {
    const sel = this.selector();
    const nodes = sel
      ? Array.from(this.host.querySelectorAll<HTMLElement>(sel))
      : (Array.from(this.host.children) as HTMLElement[]);
    const fresh = nodes.filter(n => !this.seen.has(n));
    if (!fresh.length) return;

    fresh.forEach(n => { this.seen.add(n); n.style.transition = 'none'; });
    gsap.set(fresh, { opacity: 0, y: 32 });

    ScrollTrigger.batch(fresh, {
      start: 'top 90%',
      once: true,
      onEnter: batch =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, stagger: this.each(), overwrite: true, clearProps: CLEAR }),
    });
  }
}