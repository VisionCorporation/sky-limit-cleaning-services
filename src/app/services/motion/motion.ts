import { Injectable, NgZone, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const CLEAR = 'opacity,transform,transition';

@Injectable({ providedIn: 'root' })
export class Motion {
  private zone = inject(NgZone);
  private ready = false;

  get canAnimate() {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  init() {
    if (this.ready) return;
    this.ready = true;
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'power3.out', duration: 0.8 });

    // Lazy images change page height, so re-measure triggers when they load
    let t: ReturnType<typeof setTimeout>;
    document.addEventListener('load', () => {
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 150);
    }, true);
  }

  // keep GSAP/ScrollTrigger out of Angular change detection
  run<T>(fn: () => T): T {
    return this.zone.runOutsideAngular(fn);
  }
}