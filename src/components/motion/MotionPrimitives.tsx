'use client';

import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import { LazyMotion, MotionConfig, domAnimation, m } from 'motion/react';
import { MOTION_DURATIONS, MOTION_EASINGS } from '@/lib/motion/tokens';

export function AppMotionProvider({ children }: { readonly children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>{children}</LazyMotion>
    </MotionConfig>
  );
}

interface EditorialRevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
}

/**
 * Progressive-enhancement editorial reveal: keeps essential prose readable
 * immediately while smoothly settling vertical poise on scroll entry.
 */
export function EditorialReveal({
  children,
  className,
  delay = 0,
}: EditorialRevealProps) {
  return (
    <m.div
      initial={{ opacity: 0.94, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: MOTION_DURATIONS.reveal,
        delay,
        ease: MOTION_EASINGS.ascensionCurve,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface MaskedFrameRevealProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export function MaskedFrameReveal({ children, className }: MaskedFrameRevealProps) {
  return (
    <m.div
      initial={{ clipPath: 'inset(0% 0% 6% 0%)', opacity: 0.95 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: MOTION_DURATIONS.hero,
        ease: MOTION_EASINGS.ascensionCurve,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

/**
 * Top hairline scroll progress bar integrated with the sticky header edge.
 * Uses direct DOM transform updates without React state re-renders.
 */
export function ScrollProgressRail() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      el.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[#B49A70] transition-none"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

interface MagneticControlProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly strength?: number;
}

/**
 * Fine-pointer subtle magnetic offset using lightweight RAF damping
 * (zero heavy GSAP dependency on initial above-the-fold hydration).
 */
export function MagneticControl({
  children,
  className = 'inline-block',
  strength = 6,
}: MagneticControlProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    ) {
      return;
    }

    const node = wrapperRef.current;
    if (!node) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      node.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      if (Math.abs(targetX - curX) > 0.05 || Math.abs(targetY - curY) > 0.05) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * strength * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * strength * 2;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    node.addEventListener('pointermove', onMove, { passive: true });
    node.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
      node.style.transform = '';
    };
  }, [strength]);

  return (
    <div ref={wrapperRef} className={className}>
      {children}
    </div>
  );
}

/**
 * Context-aware optical reticle indicator for fine pointers on desktop.
 * Uses lightweight RAF interpolation without hiding the native OS cursor.
 */
export function PrecisionCursor() {
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (
      !window.matchMedia('(pointer: fine) and (hover: hover)').matches ||
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches ||
      window.innerWidth < 1024
    ) {
      return;
    }

    const reticle = reticleRef.current;
    if (!reticle) return;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.25;
      curY += (targetY - curY) * 0.25;
      reticle.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      if (Math.abs(targetX - curX) > 0.2 || Math.abs(targetY - curY) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) rafId = window.requestAnimationFrame(tick);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest('[data-cursor]') as HTMLElement | null;
      const tag = tagged?.getAttribute('data-cursor') ?? null;
      setCursorLabel((prev) => (prev === tag ? prev : tag));
    };

    const onLeaveWindow = () => {
      setCursorLabel(null);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeaveWindow);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeaveWindow);
    };
  }, []);

  return (
    <div
      ref={reticleRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-50 hidden lg:flex items-center justify-center transition-opacity duration-200 ${
        cursorLabel ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex items-center gap-1.5 rounded-full border border-[#B49A70] bg-[#102523]/92 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-[#F5F3ED] shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#B49A70]" />
        <span>{cursorLabel}</span>
      </div>
    </div>
  );
}
