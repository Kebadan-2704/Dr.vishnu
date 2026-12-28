'use client';

import React, { useEffect, useRef } from 'react';

interface ScrollParallaxPlateProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly shiftY?: number;
}

/**
 * GSAP ScrollTrigger subtle vertical depth for desktop photographic plates.
 * - Uses gsap.matchMedia() so touch viewports & prefers-reduced-motion remain static.
 * - Lazy-loads GSAP once the plate enters the vicinity of the viewport.
 */
export function ScrollParallaxPlate({
  children,
  className = '',
  shiftY = 24,
}: ScrollParallaxPlateProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (
      window.innerWidth < 1024 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !outerRef.current ||
      !innerRef.current
    ) {
      return;
    }

    let cancelled = false;
    let revertMedia: (() => void) | null = null;

    const init = async () => {
      const { gsap, ensureGsapRegistered } = await import('@/lib/motion/gsap');
      if (cancelled || !outerRef.current || !innerRef.current) return;
      ensureGsapRegistered();

      const mm = gsap.matchMedia();
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.fromTo(
            innerRef.current,
            { y: -shiftY },
            {
              y: shiftY,
              ease: 'none',
              scrollTrigger: {
                trigger: outerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.45,
              },
            }
          );
        }
      );

      revertMedia = () => mm.revert();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void init();
        }
      },
      { rootMargin: '220px' }
    );

    observer.observe(outerRef.current);

    return () => {
      cancelled = true;
      observer.disconnect();
      revertMedia?.();
    };
  }, [shiftY]);

  return (
    <div ref={outerRef} className={className}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
