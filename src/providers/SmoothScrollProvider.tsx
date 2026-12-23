'use client';

import React, { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Fine-pointer desktop-only Lenis smooth inertial scroll synchronized cleanly
 * with GSAP ScrollTrigger via a single GSAP ticker loop.
 * Deferred until first scroll/wheel interaction or idle so initial page load
 * stays lean and fast; touch devices and reduced-motion keep 100% native scroll.
 */
export function SmoothScrollProvider({ children }: { readonly children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isDesktopViewport = window.innerWidth >= 1024;

    if (!isFinePointer || prefersReducedMotion || !isDesktopViewport) {
      return;
    }

    let cancelled = false;
    let booted = false;
    let destroyFn: (() => void) | undefined;

    const boot = async () => {
      if (booted || cancelled) return;
      booted = true;

      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] =
        await Promise.all([
          import('lenis'),
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        autoRaf: false,
        duration: 0.92,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1,
      });

      const onLenisScroll = () => {
        ScrollTrigger.update();
      };
      lenis.on('scroll', onLenisScroll);

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      const handleAnchorClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement | null;
        const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
        if (!anchor) return;
        const hash = anchor.getAttribute('href');
        if (!hash || hash === '#') return;
        const el = document.querySelector(hash);
        if (el instanceof HTMLElement) {
          event.preventDefault();
          lenis.scrollTo(el, { offset: -88 });
        }
      };

      document.addEventListener('click', handleAnchorClick);

      destroyFn = () => {
        document.removeEventListener('click', handleAnchorClick);
        gsap.ticker.remove(onTick);
        lenis.off('scroll', onLenisScroll);
        lenis.destroy();
      };
    };

    const onFirstScrollIntent = () => {
      window.removeEventListener('wheel', onFirstScrollIntent);
      window.removeEventListener('scroll', onFirstScrollIntent);
      void boot();
    };

    window.addEventListener('wheel', onFirstScrollIntent, { passive: true, once: true });
    window.addEventListener('scroll', onFirstScrollIntent, { passive: true, once: true });

    const idleTimer = window.setTimeout(() => {
      void boot();
    }, 1500);

    return () => {
      cancelled = true;
      window.clearTimeout(idleTimer);
      window.removeEventListener('wheel', onFirstScrollIntent);
      window.removeEventListener('scroll', onFirstScrollIntent);
      destroyFn?.();
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.scrollY === 0) return;
    const refresh = async () => {
      const { ScrollTrigger, ensureGsapRegistered } = await import(
        '@/lib/motion/gsap'
      );
      ensureGsapRegistered();
      ScrollTrigger.refresh();
    };
    const timerId = window.setTimeout(() => {
      void refresh();
    }, 160);
    return () => {
      window.clearTimeout(timerId);
    };
  }, [pathname]);

  return <>{children}</>;
}
