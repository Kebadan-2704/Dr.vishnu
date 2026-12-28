'use client';

import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let registered = false;

export function ensureGsapRegistered(): void {
  if (typeof window === 'undefined' || registered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText, DrawSVGPlugin);
  if (!CustomEase.get('ascension')) {
    CustomEase.create('ascension', '0.16, 1, 0.3, 1');
  }
  registered = true;
}

let suitePromise: Promise<typeof import('./gsap')> | null = null;

/**
 * Lazy-loads the GSAP + SplitText + ScrollTrigger module only when desktop
 * motion choreography or below-the-fold scroll scenes actually initialize.
 */
export function loadGsapSuite() {
  if (!suitePromise) {
    suitePromise = import('./gsap').then((mod) => {
      mod.ensureGsapRegistered();
      return mod;
    });
  }
  return suitePromise;
}

export { gsap, ScrollTrigger, CustomEase, SplitText, DrawSVGPlugin };
