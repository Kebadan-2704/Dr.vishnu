'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';

const LazyOpticalShader = dynamic(
  () =>
    import('@/components/three/OpticalShaderCanvas').then(
      (mod) => mod.OpticalShaderCanvas
    ),
  { ssr: false }
);

interface SapphireGoldBackdropProps {
  /**
   * "live": Organic SVG caustics everywhere + viewport-gated WebGL GLSL shader on desktop >= 768px.
   * "svg": Crisp zero-WebGL flowing gold caustic layer for mobile, cards, drawers & diagram boxes.
   */
  readonly mode?: 'live' | 'svg';
  readonly tone?: 'abyss' | 'sovereign';
  readonly intensity?: 'subtle' | 'rich';
}

/**
 * Unified flowing Champagne-Gold caustic silk backdrop layered over deep Sapphire surfaces.
 * Uses unique SVG gradient IDs via React useId() so multiple bands on the same page
 * never collide in DOM clip/gradient resolution, while keeping contrast WCAG 2.2 AA safe.
 */
export function SapphireGoldBackdrop({
  mode = 'svg',
  tone = 'abyss',
  intensity = 'rich',
}: SapphireGoldBackdropProps) {
  const uid = useId().replace(/:/g, '');
  const prefersReducedMotion = usePrefersReducedMotion();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shaderActive, setShaderActive] = useState(false);

  useEffect(() => {
    if (mode !== 'live' || prefersReducedMotion) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setShaderActive(true);
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mode, prefersReducedMotion]);

  const gradA = `gold-silk-a-${uid}`;
  const gradB = `gold-silk-b-${uid}`;
  const radialGlow = `sapphire-glow-${uid}`;
  const strokeOpacity = intensity === 'subtle' ? 0.23 : 0.32;
  const glowColor = tone === 'sovereign' ? '#173457' : '#0F243E';
  const baseColor = tone === 'sovereign' ? '#0D1E33' : '#081423';

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Flowing Organic Gold Caustic Silk Veins (Instant & Mobile-Safe) */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id={radialGlow} cx="72%" cy="32%" r="68%">
            <stop offset="0%" stopColor={glowColor} stopOpacity="0.92" />
            <stop offset="62%" stopColor={baseColor} stopOpacity="0.96" />
            <stop offset="100%" stopColor={baseColor} stopOpacity="1" />
          </radialGradient>
          <linearGradient id={gradA} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B89352" stopOpacity="0" />
            <stop offset="28%" stopColor="#D4AF6A" stopOpacity={strokeOpacity} />
            <stop offset="56%" stopColor="#E8CC96" stopOpacity={strokeOpacity * 0.9} />
            <stop offset="84%" stopColor="#B89352" stopOpacity={strokeOpacity * 0.55} />
            <stop offset="100%" stopColor="#B89352" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={gradB} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B89352" stopOpacity="0" />
            <stop offset="35%" stopColor="#E8CC96" stopOpacity={strokeOpacity * 0.85} />
            <stop offset="70%" stopColor="#B89352" stopOpacity={strokeOpacity} />
            <stop offset="100%" stopColor="#B89352" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1440" height="720" fill={`url(#${radialGlow})`} />

        {/* Organic Fluid Ribbon Contours echoing FBM caustic waves */}
        <path
          d="M-60 560 C 140 340, 260 490, 420 260 C 570 40, 820 210, 1020 -30"
          fill="none"
          stroke={`url(#${gradA})`}
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M-40 620 C 170 410, 310 550, 470 320 C 620 90, 890 250, 1110 20"
          fill="none"
          stroke={`url(#${gradB})`}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M520 760 C 660 510, 890 590, 1080 350 C 1220 170, 1340 240, 1510 110"
          fill="none"
          stroke={`url(#${gradA})`}
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M910 760 C 1030 580, 1170 610, 1310 420 C 1400 290, 1460 320, 1520 260"
          fill="none"
          stroke={`url(#${gradB})`}
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M120 -40 C 180 140, 70 260, 170 420 C 260 560, 120 680, 240 770"
          fill="none"
          stroke={`url(#${gradB})`}
          strokeWidth="16"
          strokeLinecap="round"
        />
      </svg>

      {mode === 'live' && shaderActive && (
        <LazyOpticalShader
          tone={tone}
          className="absolute inset-0 h-full w-full opacity-90"
        />
      )}
    </div>
  );
}
