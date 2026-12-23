'use client';

import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export function ensureGsapRegistered(): void {
  if (typeof window === 'undefined' || registered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create('ascension', '0.16, 1, 0.3, 1');
  registered = true;
}

export { gsap, ScrollTrigger, CustomEase };
