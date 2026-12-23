'use client';

import { type RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import { ensureGsapRegistered, gsap } from '@/lib/motion/gsap';

interface GsapTimelineSpineProps {
  readonly sectionRef: RefObject<HTMLElement | null>;
  readonly progressRef: RefObject<HTMLDivElement | null>;
}

/**
 * ScrollTrigger-driven timeline spine powered by @gsap/react useGSAP.
 * Loaded dynamically only once the Heritage section nears the desktop viewport.
 */
export function GsapTimelineSpine({
  sectionRef,
  progressRef,
}: GsapTimelineSpineProps) {
  useGSAP(
    () => {
      if (!sectionRef.current || !progressRef.current) return;
      ensureGsapRegistered();

      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.3,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return null;
}
