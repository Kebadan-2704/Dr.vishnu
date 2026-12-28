'use client';

import React, { useId, type ReactNode } from 'react';

interface OrnatePhotoFrameProps {
  readonly children: ReactNode;
  readonly variant?: 'light' | 'dark';
  readonly className?: string;
}

/**
 * Museum-grade Champagne-Gold & Sapphire Corner Bracket Photo Plate.
 * Wraps authentic photographs with tactile metallic brackets and delicate double rules.
 */
export function OrnatePhotoFrame({
  children,
  variant = 'light',
  className = '',
}: OrnatePhotoFrameProps) {
  const bracketColor =
    variant === 'dark' ? 'border-[#E8CC96]' : 'border-[#B89352]';
  const outerBorder =
    variant === 'dark'
      ? 'border-[#B89352]/40 bg-[#0B1B30]/75'
      : 'border-[#D5CFC2] bg-white/85';

  return (
    <div
      className={`group relative p-1.5 sm:p-2 border ${outerBorder} rounded-[2px] shadow-[0_14px_34px_-18px_rgba(8,20,35,0.22)] ${className}`}
    >
      {/* Architectural Champagne-Gold Corner Brackets */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 ${bracketColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 ${bracketColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-px -bottom-px h-3 w-3 border-l-2 border-b-2 ${bracketColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-px -bottom-px h-3 w-3 border-r-2 border-b-2 ${bracketColor}`}
      />
      {children}
    </div>
  );
}

interface GoldFiligreeRuleProps {
  readonly tone?: 'light' | 'dark';
  readonly label?: string;
  readonly className?: string;
}

/**
 * Symmetrical Champagne-Gold Architectural Divider Crest for section choreography.
 */
export function GoldFiligreeRule({
  tone = 'light',
  label,
  className = '',
}: GoldFiligreeRuleProps) {
  const lineBg =
    tone === 'dark'
      ? 'from-transparent via-[#B89352]/65 to-[#E8CC96]/85'
      : 'from-transparent via-[#B89352]/55 to-[#B89352]/90';
  const diamondFill = tone === 'dark' ? 'border-[#E8CC96] bg-[#081423]' : 'border-[#B89352] bg-[#F8F8F6]';
  const textInk = tone === 'dark' ? 'text-[#E8CC96]' : 'text-[#7A5B28]';

  return (
    <div
      aria-hidden={!label}
      className={`flex items-center justify-center gap-3 sm:gap-4 ${className}`}
    >
      <span className={`h-px flex-1 bg-gradient-to-r ${lineBg}`} />
      <span className="inline-flex items-center gap-2 shrink-0">
        <span className={`h-1.5 w-1.5 rotate-45 border ${diamondFill}`} />
        {label ? (
          <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${textInk}`}>
            {label}
          </span>
        ) : (
          <span className="h-2.5 w-2.5 rotate-45 border border-[#B89352] bg-[#B89352]/20" />
        )}
        <span className={`h-1.5 w-1.5 rotate-45 border ${diamondFill}`} />
      </span>
      <span className={`h-px flex-1 bg-gradient-to-l ${lineBg}`} />
    </div>
  );
}

/**
 * Luminous Warm-Paper Champagne-Gold Contour Filigree backdrop for Hero & Page Intros.
 */
export function HeroArchitecturalWash() {
  const uid = useId().replace(/:/g, '');
  const grad = `hero-gold-wash-${uid}`;
  const subtleGrad = `hero-gold-soft-${uid}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 800"
      preserveAspectRatio="none"
      className="pointer-events-none select-none absolute inset-0 h-full w-full opacity-90"
    >
      <defs>
        <radialGradient id={subtleGrad} cx="78%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#E8CC96" stopOpacity="0.16" />
          <stop offset="55%" stopColor="#B89352" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FAF9F6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={grad} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B89352" stopOpacity="0.08" />
          <stop offset="48%" stopColor="#B89352" stopOpacity="0.34" />
          <stop offset="78%" stopColor="#E8CC96" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#0D1E33" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="1440" height="800" fill={`url(#${subtleGrad})`} />
      <path
        d="M-60 660 C 240 420, 480 610, 820 270 C 1080 10, 1300 180, 1500 -40"
        fill="none"
        stroke={`url(#${grad})`}
        strokeWidth="2.8"
      />
      <path
        d="M-20 750 C 310 500, 560 665, 920 330 C 1155 110, 1365 235, 1530 40"
        fill="none"
        stroke={`url(#${grad})`}
        strokeWidth="1.4"
        strokeDasharray="6 7"
      />
      <path
        d="M-40 160 C 260 60, 460 220, 740 80 C 980 -40, 1220 70, 1480 -20"
        fill="none"
        stroke={`url(#${grad})`}
        strokeWidth="1.2"
        opacity="0.7"
      />
      <circle cx="1160" cy="330" r="245" fill="none" stroke="#B89352" strokeOpacity="0.2" strokeWidth="1.1" />
      <circle cx="1160" cy="330" r="335" fill="none" stroke="#B89352" strokeOpacity="0.11" strokeWidth="1" />
    </svg>
  );
}
