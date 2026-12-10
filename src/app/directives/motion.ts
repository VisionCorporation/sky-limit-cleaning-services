import { Reveal } from './reveal/reveal';
import { Stagger } from './stagger/stagger';
import { HeroIntro } from './hero-intro/hero-intro';
import { Float } from './float/float';

export const MOTION = [Reveal, Stagger, HeroIntro, Float] as const;