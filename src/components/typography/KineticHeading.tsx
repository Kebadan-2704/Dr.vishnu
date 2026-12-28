'use client';

import React, { useEffect, useRef } from 'react';
import { useLocale } from '@/hooks/use-locale';

interface KineticHeadingProps {
  readonly as?: 'h1' | 'h2' | 'h3';
  readonly id?: string;
  readonly className?: string;
  readonly children: React.ReactNode;
  readonly animateOnMount?: boolean;
}

const TAMIL_GLYPH_RE = /[\u0B80-\u0BFF]/;

/**
 * Editorial typographic reveal heading powered by GSAP SplitText masked lines.
 * - Renders semantic heading HTML immediately visible (opacity: 1) so LCP never stalls.
 * - Automatically bypasses character/line DOM splitting for Tamil text to keep script ligatures 100% intact.
 * - Cleans up SplitText wrappers deterministically on unmount or locale switch.
 */
export function KineticHeading({
  as = 'h2',
  id,
  className = '',
  children,
  animateOnMount = false,
}: KineticHeadingProps) {
  const { locale } = useLocale();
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

    const hasTamil =
      locale === 'ta' || TAMIL_GLYPH_RE.test(el.textContent || '');
    const aboveFold = el.getBoundingClientRect().top < window.innerHeight * 0.92;
    if (aboveFold) return;

    let cancelled = false;
    let revertFn: (() => void) | null = null;

    const triggerReveal = async () => {
      if (hasTamil) {
        el.style.transition =
          'transform 560ms cubic-bezier(0.16, 1, 0.3, 1), opacity 500ms ease-out';
        el.style.transform = 'translate3d(0, 0, 0)';
        el.style.opacity = '1';
        return;
      }

      try {
        const [{ gsap, SplitText, ensureGsapRegistered }] = await Promise.all([
          import('@/lib/motion/gsap'),
        ]);
        if (cancelled) return;
        ensureGsapRegistered();

        if ('fonts' in document) {
          await document.fonts.ready;
        }
        if (cancelled || !headingRef.current) return;

        const ctx = gsap.context(() => {
          const split = SplitText.create(headingRef.current!, {
            type: 'lines',
            mask: 'lines',
            aria: 'auto',
            autoSplit: true,
            onSplit(self) {
              return gsap.fromTo(
                self.lines,
                { yPercent: 108, opacity: 0.95 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.72,
                  stagger: 0.065,
                  ease: 'ascension',
                  clearProps: 'transform,opacity',
                }
              );
            },
          });

          return () => split.revert();
        }, headingRef);

        revertFn = () => ctx.revert();
      } catch {
        el.style.transform = 'translate3d(0, 0, 0)';
        el.style.opacity = '1';
      }
    };

    if (hasTamil) {
      el.style.transform = 'translate3d(0, 10px, 0)';
      el.style.opacity = '0.92';
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void triggerReveal();
        }
      },
      { rootMargin: '0px 0px -48px 0px', threshold: 0.05 }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      revertFn?.();
      el.style.transform = '';
      el.style.opacity = '';
      el.style.transition = '';
    };
  }, [animateOnMount, locale]);

  const Tag = as;

  return (
    <Tag ref={headingRef} id={id} className={className}>
      {children}
    </Tag>
  );
}
