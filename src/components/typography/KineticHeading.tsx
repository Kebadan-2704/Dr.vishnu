'use client';

import React, { useEffect, useRef } from 'react';

interface KineticHeadingProps {
  readonly as?: 'h1' | 'h2' | 'h3';
  readonly id?: string;
  readonly className?: string;
  readonly children: React.ReactNode;
  readonly animateOnMount?: boolean;
}

/**
 * High-performance typographic reveal heading.
 * - Preserves semantic heading DOM nodes without splitting text into wrapper divs
 *   (zero forced layout recalculation and keeps Tamil ligatures 100% intact).
 * - Never hides headings at opacity 0 mid-scroll; applies a GPU transform-only
 *   poise transition via IntersectionObserver with zero React re-renders.
 */
export function KineticHeading({
  as = 'h2',
  id,
  className = '',
  children,
  animateOnMount = false,
}: KineticHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || animateOnMount) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const el = headingRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    // Only stage headings currently below the fold
    if (el.getBoundingClientRect().top < window.innerHeight * 0.98) {
      return;
    }

    el.style.transform = 'translate3d(0, 8px, 0)';
    el.style.opacity = '0.92';

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          el.style.transition =
            'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 420ms ease-out';
          el.style.transform = 'translate3d(0, 0, 0)';
          el.style.opacity = '1';
        }
      },
      { rootMargin: '0px 0px -8px 0px', threshold: 0.01 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      el.style.transform = '';
      el.style.opacity = '';
      el.style.transition = '';
    };
  }, [animateOnMount]);

  const Tag = as;

  return (
    <Tag ref={headingRef} id={id} className={className}>
      {children}
    </Tag>
  );
}
