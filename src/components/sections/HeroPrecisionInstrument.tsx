'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { SapphireGoldBackdrop } from '@/components/three/SapphireGoldBackdrop';
import { useLocale } from '@/hooks/use-locale';

type FocalMode = 'enamel' | 'endodontic' | 'digital';

interface ModeSpec {
  readonly id: FocalMode;
  readonly code: string;
  readonly title: { readonly en: string; readonly ta: string };
  readonly axis: { readonly en: string; readonly ta: string };
  readonly note: { readonly en: string; readonly ta: string };
}

const FOCAL_MODES: readonly ModeSpec[] = [
  {
    id: 'enamel',
    code: '01',
    title: { en: 'Preservation', ta: 'பல் பாதுகாப்பு' },
    axis: {
      en: 'ENAMEL SHELL · CONSERVATIVE MARGIN',
      ta: 'எனாமல் பாதுகாப்பு · இயற்கைக் கட்டமைப்பு',
    },
    note: {
      en: 'Conserving sound natural enamel and dentin structure before invasive intervention.',
      ta: 'இயற்கையான பல் எனாமல் மற்றும் டென்டின் கட்டமைப்பைப் பாதுகாக்கும் அணுகுமுறை.',
    },
  },
  {
    id: 'endodontic',
    code: '02',
    title: { en: 'Endodontics', ta: 'வேர் சிகிச்சை' },
    axis: {
      en: 'PULP CHAMBER · APICAL SEAL',
      ta: 'பல்ப் அறை · துல்லிய வேர் அடைப்பு',
    },
    note: {
      en: 'Focused illumination and root canal disinfection to retain natural tooth roots.',
      ta: 'துல்லியமான வேர் சுத்திகரிப்பு மற்றும் அடைப்பு மூலம் இயற்கைப் பல்லைக் காத்தல்.',
    },
  },
  {
    id: 'digital',
    code: '03',
    title: { en: 'Digital Plan', ta: 'டிஜிட்டல் திட்டம்' },
    axis: {
      en: 'OPTICAL MESH · SELECTIVE CBCT',
      ta: '3D ஸ்கேன் பதிவு · தேவைக்கேற்ற CBCT',
    },
    note: {
      en: '3D spatial clarity used strictly where clinically indicated for predictable planning.',
      ta: 'மருத்துவத் தேவைக்கு ஏற்ப முப்பரிமாணத் துல்லியத்துடன் திட்டமிடல்.',
    },
  },
] as const;

/**
 * Architectural Optical Precision Instrument for the Hero focal plate.
 * Uses pure CSS stroke-draw keyframes and lightweight RAF pointer parallax.
 */
export function HeroPrecisionInstrument() {
  const { locale } = useLocale();
  const [mode, setMode] = useState<FocalMode>('endodontic');
  const frameRef = useRef<HTMLDivElement | null>(null);

  const active = FOCAL_MODES.find((m) => m.id === mode) ?? FOCAL_MODES[1]!;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 1024
    ) {
      return;
    }

    const el = frameRef.current;
    if (!el) return;

    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;
    let rafId = 0;

    const tick = () => {
      curRx += (targetRx - curRx) * 0.14;
      curRy += (targetRy - curRy) * 0.14;
      el.style.transform = `perspective(1000px) rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;
      if (Math.abs(targetRx - curRx) > 0.02 || Math.abs(targetRy - curRy) > 0.02) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetRy = ((e.clientX - rect.left) / rect.width - 0.5) * 5;
      targetRx = -((e.clientY - rect.top) / rect.height - 0.5) * 5;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onLeave = () => {
      targetRx = 0;
      targetRy = 0;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.style.transform = '';
    };
  }, []);

  return (
    <div
      ref={frameRef}
      data-cursor="inspect"
      className="relative overflow-hidden rounded-2xl border border-[#B89352]/40 bg-[#0B1B30] text-[#FBFBFD] p-5 sm:p-6 md:p-7 shadow-[0_24px_60px_-28px_rgba(15,39,68,0.45)]"
    >
      <SapphireGoldBackdrop mode="svg" tone="sovereign" intensity="subtle" />
      <div className="relative z-10">
      {/* Top Optical Telemetry Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-dark)] pb-3.5">
        <MonoTelemetry className="text-[#E8CC96]">
          {locale === 'ta' ? 'துல்லியத்தின் கலை' : 'THE ART OF PRECISION'}
        </MonoTelemetry>
        <MonoTelemetry className="text-[#CBD5E1]/80">
          {active.axis[locale]}
        </MonoTelemetry>
      </div>

      {/* Central Architectural Optical & Endodontic Reticle */}
      <div className="relative my-4 flex items-center justify-center">
        <svg
          viewBox="0 0 380 340"
          role="img"
          aria-label={
            locale === 'ta'
              ? 'பல் எனாமல் பாதுகாப்பு, வேர் சிகிச்சை மற்றும் டிஜிட்டல் திட்டமிடலைக் காட்டும் துல்லிய அளவீட்டு வரைபடம்'
              : 'Precision dental anatomy calibration reticle illustrating enamel conservation, endodontic root pathways, and digital planning axes'
          }
          className="w-full max-w-[350px] h-auto"
        >
          <line x1="190" y1="12" x2="190" y2="328" stroke="#CBD5E1" strokeOpacity="0.18" strokeDasharray="3 4" />
          <line x1="20" y1="170" x2="360" y2="170" stroke="#CBD5E1" strokeOpacity="0.18" strokeDasharray="3 4" />

          <circle
            cx="190"
            cy="170"
            r="142"
            pathLength={100}
            fill="none"
            stroke="#CBD5E1"
            strokeOpacity="0.18"
            strokeWidth="1"
            className="precision-draw-arc"
          />
          <circle
            cx="190"
            cy="170"
            r="112"
            fill="none"
            stroke="#B89352"
            strokeOpacity={mode === 'digital' ? '0.88' : '0.45'}
            strokeWidth={mode === 'digital' ? '1.6' : '1'}
            strokeDasharray="6 4"
            className="transition-all duration-300"
          />
          <circle
            cx="190"
            cy="170"
            r="76"
            fill="none"
            stroke="#CBD5E1"
            strokeOpacity="0.22"
            strokeWidth="0.9"
          />

          <text x="183" y="22" fill="#E8CC96" fontSize="9" fontFamily="monospace">00°</text>
          <text x="342" y="173" fill="#E8CC96" fontSize="9" fontFamily="monospace">90°</text>
          <text x="180" y="330" fill="#E8CC96" fontSize="9" fontFamily="monospace">180°</text>
          <text x="14" y="173" fill="#E8CC96" fontSize="9" fontFamily="monospace">270°</text>

          <path
            d="M126 116C122 76 154 62 178 70C186 73 194 73 202 70C226 62 258 76 254 116C250 144 238 164 232 194C226 228 220 266 206 274C196 278 192 250 190 212C188 250 184 278 174 274C160 266 154 228 148 194C142 164 130 144 126 116Z"
            pathLength={100}
            fill={mode === 'enamel' ? 'rgba(245, 243, 237, 0.14)' : 'rgba(245, 243, 237, 0.05)'}
            stroke="#FBFBFD"
            strokeOpacity={mode === 'enamel' ? '0.95' : '0.68'}
            strokeWidth={mode === 'enamel' ? '2.2' : '1.4'}
            className="precision-draw-arc precision-draw-arc-delay-1 transition-all duration-300"
          />

          <path
            d="M140 118C138 88 160 78 179 84C186 86 194 86 201 84C220 78 242 88 240 118C236 142 226 162 221 190C216 218 212 248 204 254C198 248 194 218 190 188C186 218 182 248 176 254C168 248 164 218 159 190C154 162 144 142 140 118Z"
            pathLength={100}
            fill="none"
            stroke="#CBD5E1"
            strokeOpacity={mode === 'enamel' ? '0.78' : '0.35'}
            strokeWidth="1.2"
            className="precision-draw-arc precision-draw-arc-delay-2 transition-all duration-300"
          />

          <path
            d="M164 126C166 110 214 110 216 126C215 144 202 152 201 168C201 196 206 234 205 256M179 168C179 196 174 234 175 256"
            pathLength={100}
            fill="none"
            stroke="#B89352"
            strokeOpacity={mode === 'endodontic' ? '1' : '0.45'}
            strokeWidth={mode === 'endodontic' ? '2.6' : '1.4'}
            strokeLinecap="round"
            className="precision-draw-arc precision-draw-arc-delay-2 transition-all duration-300"
          />
          <path
            d="M166 127C172 118 208 118 214 127C211 142 201 150 190 150C179 150 169 142 166 127Z"
            fill="#B89352"
            fillOpacity={mode === 'endodontic' ? '0.28' : '0.1'}
            stroke="#B89352"
            strokeOpacity={mode === 'endodontic' ? '0.95' : '0.4'}
            strokeWidth="1.4"
            className="transition-all duration-300"
          />

          <g
            opacity={mode === 'digital' ? 1 : 0.25}
            className="transition-opacity duration-300"
          >
            <polygon
              points="190,88 228,112 220,160 190,174 160,160 152,112"
              fill="none"
              stroke="#E8CC96"
              strokeWidth="1.2"
            />
            <circle cx="190" cy="88" r="3" fill="#E8CC96" />
            <circle cx="228" cy="112" r="3" fill="#E8CC96" />
            <circle cx="152" cy="112" r="3" fill="#E8CC96" />
            <circle cx="190" cy="174" r="3.5" fill="#FBFBFD" />
          </g>
        </svg>
      </div>

      {/* Interactive Mode Switcher */}
      <div className="space-y-3 border-t border-[var(--hairline-dark)] pt-4">
        <div
          role="tablist"
          aria-label={locale === 'ta' ? 'மருத்துவக் கவன நிலைகள்' : 'Clinical focus calibration modes'}
          className="grid grid-cols-3 gap-1.5"
        >
          {FOCAL_MODES.map((item) => {
            const activeTab = item.id === mode;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeTab}
                onClick={() => setMode(item.id)}
                className={`min-h-[44px] px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                  activeTab
                    ? 'bg-[#FBFBFD] text-[#0B1B30] border-[#FBFBFD]'
                    : 'bg-[#122845] text-[#CBD5E1] border-[var(--hairline-dark)] hover:border-[#B89352]'
                }`}
              >
                <span
                  className={`block font-mono text-[10px] tracking-widest ${
                    activeTab ? 'text-[#7A5C29]' : 'text-[#E8CC96]'
                  }`}
                >
                  {item.code}
                </span>
                <span className="block text-xs font-semibold truncate">
                  {item.title[locale]}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs leading-relaxed text-[#CBD5E1] min-h-[36px]">
          {active.note[locale]}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[var(--hairline-dark)] text-[11px] font-mono tracking-wider text-[#E8CC96]/90">
          <span>{locale === 'ta' ? 'மருத்துவர் விஷ்ணு' : 'DR. VISHNU'}</span>
          <span>
            {locale === 'ta'
              ? 'பெல்லி டென்டல் · 1960-கள் முதல்'
              : 'BELLIE DENTAL · EST. LATE 1960S'}
          </span>
        </div>
      </div>
      </div>
    </div>
  );
}
