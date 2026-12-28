'use client';

import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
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
 * immediately while settling cleanly on viewport entry.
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

/**
 * Curtain clip-path wipe reveal for editorial photography plates.
 */
export function MaskedFrameReveal({ children, className }: MaskedFrameRevealProps) {
  return (
    <m.div
      initial={{ clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.96 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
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
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[#B89352] transition-none"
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
 * Fine-pointer magnetic response strictly for desktop action buttons.
 */
export function MagneticControl({
  children,
  className = 'inline-block',
  strength = 5,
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
 * Architectural context reticle indicator strictly for fine-pointer desktop views.
 * Never obscures OS cursors or text inputs.
 */
export function PrecisionCursor() {
  const pathname = usePathname() ?? '/';
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const [cursorState, setCursorState] = useState<{
    readonly path: string;
    readonly label: string | null;
  }>({ path: pathname, label: null });

  const cursorLabel = cursorState.path === pathname ? cursorState.label : null;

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
      curX += (targetX - curX) * 0.24;
      curY += (targetY - curY) * 0.24;
      reticle.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(16px, 16px)`;
      if (Math.abs(targetX - curX) > 0.2 || Math.abs(targetY - curY) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const updateLabelFromElement = (el: HTMLElement | null) => {
      if (!el || el.closest('input, textarea, select, [contenteditable]')) {
        setCursorState((prev) =>
          prev.path === pathname && prev.label === null
            ? prev
            : { path: pathname, label: null }
        );
        return;
      }
      const tagged = el.closest('[data-cursor]') as HTMLElement | null;
      const tag = tagged?.getAttribute('data-cursor') ?? null;
      setCursorState((prev) =>
        prev.path === pathname && prev.label === tag
          ? prev
          : { path: pathname, label: tag }
      );
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
      updateLabelFromElement(e.target as HTMLElement | null);
    };

    const onScroll = () => {
      if (targetX < 0 || targetY < 0) return;
      updateLabelFromElement(
        document.elementFromPoint(targetX, targetY) as HTMLElement | null
      );
    };

    const onLeaveWindow = () => {
      setCursorState({ path: pathname, label: null });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeaveWindow);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeaveWindow);
    };
  }, [pathname]);

  return (
    <div
      ref={reticleRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-50 hidden lg:flex items-center justify-center transition-opacity duration-200 ${
        cursorLabel ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex items-center gap-1.5 rounded-[2px] border border-[#B89352]/80 bg-[#081423]/94 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-[#F8F8F6] shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#B89352]" />
        <span>{cursorLabel}</span>
      </div>
    </div>
  );
}
