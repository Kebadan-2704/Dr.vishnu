'use client';

import { useEffect, type ReactNode } from 'react';

/**
 * Desktop fine-pointer Lenis smooth inertial scrolling synchronized cleanly to
 * the GSAP ticker & ScrollTrigger.
 * - Defers import until browser idle or first wheel intent so initial hydration stays lean.
 * - Never intercepts touch scrolling, mobile viewports (<1024px), or prefers-reduced-motion.
 */
export function SmoothScrollProvider({ children }: { readonly children: ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches ||
      window.innerWidth < 1024
    ) {
      return;
    }

    let destroyed = false;
    let cleanupFn: (() => void) | null = null;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;

    const initLenis = async () => {
      if (destroyed || cleanupFn) return;
      const [{ default: Lenis }, { gsap, ScrollTrigger, ensureGsapRegistered }] =
        await Promise.all([import('lenis'), import('@/lib/motion/gsap')]);

      if (destroyed) return;
      ensureGsapRegistered();

      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.088,
        smoothWheel: true,
        anchors: true,
        allowNestedScroll: true,
        respectReducedMotion: true,
      });

      const onScroll = () => ScrollTrigger.update();
      lenis.on('scroll', onScroll);

      const tickerFn = (timeSec: number) => {
        lenis.raf(timeSec * 1000);
      };

      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);

      // Pause background Lenis inertia whenever a modal dialog opens
      const modalObserver = new MutationObserver(() => {
        const hasOpenDialog = Boolean(
          document.querySelector('[role="dialog"][data-state="open"]')
        );
        if (hasOpenDialog) lenis.stop();
        else lenis.start();
      });
      modalObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-state'],
      });

      cleanupFn = () => {
        modalObserver.disconnect();
        gsap.ticker.remove(tickerFn);
        lenis.off('scroll', onScroll);
        lenis.destroy();
      };
    };

    const scheduleInit = () => {
      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        (
          window as unknown as {
            requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
          }
        ).requestIdleCallback(() => void initLenis(), { timeout: 1400 });
      } else {
        idleTimer = globalThis.setTimeout(() => void initLenis(), 650);
      }
    };

    const onFirstWheel = () => {
      window.removeEventListener('wheel', onFirstWheel);
      void initLenis();
    };

    window.addEventListener('wheel', onFirstWheel, { passive: true, once: true });
    scheduleInit();

    return () => {
      destroyed = true;
      window.removeEventListener('wheel', onFirstWheel);
      if (idleTimer !== null) clearTimeout(idleTimer);
      cleanupFn?.();
    };
  }, []);

  return <>{children}</>;
}
