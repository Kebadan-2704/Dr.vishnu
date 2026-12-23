'use client';

import React from 'react';
import type { SupportedLocale } from '@/types/governance';

export type ToothLayerId = 'enamel' | 'dentin' | 'pulp' | 'roots';

interface ToothCrossSectionSvgProps {
  readonly selectedLayer: ToothLayerId;
  readonly onSelectLayer: (layer: ToothLayerId) => void;
  readonly crossSection: boolean;
  readonly locale?: SupportedLocale;
}

/**
 * Accessible 2D anatomical vector diagram serving as both an immediate 2D view
 * and the reduced-motion / WebGL fallback.
 * Respects crossSection cleanly: when false, displays the intact outer crown & roots;
 * when true, slices cleanly to reveal dentin, pulp chamber, and root canals.
 */
export function ToothCrossSectionSvg({
  selectedLayer,
  onSelectLayer,
  crossSection,
  locale = 'en',
}: ToothCrossSectionSvgProps) {
  const isEnamel = selectedLayer === 'enamel';
  const isDentin = selectedLayer === 'dentin';
  const isPulp = selectedLayer === 'pulp';
  const isRoots = selectedLayer === 'roots';

  const labels =
    locale === 'ta'
      ? {
          enamel: 'எனாமல்',
          dentin: 'டென்டின்',
          pulp: 'பல்ப்',
          roots: 'வேர்கள்',
        }
      : {
          enamel: 'Enamel',
          dentin: 'Dentin',
          pulp: 'Pulp',
          roots: 'Roots',
        };

  return (
    <svg
      viewBox="0 0 420 440"
      role="img"
      aria-label={
        locale === 'ta'
          ? 'எனாமல், டென்டின், பல்ப் அறை மற்றும் வேர் குழாய்களைக் காட்டும் கடைவாய்ப்பல் குறுக்குவெட்டு வரைபடம்'
          : 'Annotated molar tooth cross-section showing enamel, dentin, pulp chamber, and root canals'
      }
      className="w-full max-w-[380px] mx-auto h-auto select-none"
    >
      {/* Subtle architectural reticle */}
      <circle
        cx="210"
        cy="210"
        r="182"
        fill="none"
        stroke="rgba(201, 216, 211, 0.16)"
        strokeWidth="1"
      />
      <line
        x1="210"
        y1="16"
        x2="210"
        y2="424"
        stroke="rgba(180, 154, 112, 0.25)"
        strokeDasharray="4 4"
      />

      {/* Gumline reference */}
      <path
        d="M54 224C116 210 156 238 210 228C264 238 304 210 366 224"
        fill="none"
        stroke="rgba(201, 216, 211, 0.35)"
        strokeWidth="1.5"
      />

      {/* Roots & Cementum zone */}
      <g
        onClick={() => onSelectLayer('roots')}
        className="cursor-pointer transition-opacity"
      >
        <path
          d="M126 222C122 272 114 352 138 386C150 392 158 372 164 334C170 296 184 268 210 266C236 268 250 296 256 334C262 372 270 392 282 386C306 352 298 272 294 222Z"
          fill={isRoots ? '#B49A70' : '#D5D2C6'}
          fillOpacity={isRoots ? 0.92 : 0.88}
          stroke={isRoots ? '#FFFFFF' : '#123D3A'}
          strokeWidth={isRoots ? 2.5 : 1.5}
        />
      </g>

      {/* Enamel Crown Shell */}
      <g
        onClick={() => onSelectLayer('enamel')}
        className="cursor-pointer transition-opacity"
      >
        <path
          d="M110 142C106 86 144 62 182 74C198 79 222 79 238 74C276 62 314 86 310 142C308 176 298 202 294 224H126C122 202 112 176 110 142Z"
          fill={isEnamel ? '#FFFFFF' : '#F5F3ED'}
          stroke={isEnamel ? '#B49A70' : '#C9D8D3'}
          strokeWidth={isEnamel ? 3 : 1.75}
        />

        {/* Intact crown exterior surface developmental groove when Cross-Section is Off */}
        {!crossSection && (
          <g stroke="#C2B89F" strokeWidth="1.25" fill="none">
            <path d="M168 88C188 104 232 104 252 88" />
            <path d="M210 78V170" strokeOpacity="0.65" />
            <path d="M142 152C176 144 244 144 278 152" strokeOpacity="0.45" />
            <path
              d="M146 232C154 278 150 326 144 366M274 232C266 278 270 326 276 366"
              stroke="#9D9582"
              strokeOpacity="0.5"
            />
          </g>
        )}
      </g>

      {/* Dentin & Pulp Layers — rendered strictly in Cross-Section mode */}
      {crossSection && (
        <>
          <g
            onClick={() => onSelectLayer('dentin')}
            className="cursor-pointer transition-opacity"
          >
            <path
              d="M132 146C130 108 158 92 186 100C201 104 219 104 234 100C262 92 290 108 288 146C284 196 278 272 273 348C271 364 265 368 258 340C248 298 238 250 210 250C182 250 172 298 162 340C155 368 149 364 147 348C142 272 136 196 132 146Z"
              fill={isDentin ? '#DFD4B8' : '#ECE3CD'}
              stroke={isDentin ? '#FFFFFF' : '#B49A70'}
              strokeWidth={isDentin ? 2.5 : 1.25}
            />
          </g>

          <g
            onClick={() => onSelectLayer('pulp')}
            className="cursor-pointer transition-opacity"
          >
            <path
              d="M168 150C168 134 192 130 210 136C228 130 252 134 252 150C252 174 238 188 236 206C236 248 252 308 262 356L268 354C260 302 246 244 246 202C246 184 252 172 252 150M168 150C168 172 174 184 174 202C174 244 160 302 152 354L158 356C168 308 184 248 184 206C182 188 168 174 168 150Z"
              fill="#C57B6E"
              fillOpacity={isPulp ? 0.96 : 0.72}
              stroke={isPulp ? '#FFFFFF' : '#9B4D42'}
              strokeWidth={isPulp ? 2 : 1.2}
            />
            <path
              d="M170 152C176 136 244 136 250 152C244 178 230 190 210 190C190 190 176 178 170 152Z"
              fill="#C57B6E"
              fillOpacity={isPulp ? 0.98 : 0.8}
            />
          </g>
        </>
      )}

      {/* Interactive Pointer Callouts */}
      <g fontSize="12" fontFamily="sans-serif">
        <line x1="296" y1="104" x2="348" y2="104" stroke="#F5F3ED" strokeWidth="1" />
        <circle cx="296" cy="104" r="3.5" fill={isEnamel ? '#B49A70' : '#F5F3ED'} />
        <text
          x="354"
          y="108"
          fill={isEnamel ? '#B49A70' : '#F5F3ED'}
          fontWeight={isEnamel ? '700' : '500'}
        >
          {labels.enamel}
        </text>

        {crossSection && (
          <>
            <line x1="264" y1="162" x2="348" y2="162" stroke="#C9D8D3" strokeWidth="1" />
            <circle cx="264" cy="162" r="3.5" fill={isDentin ? '#B49A70' : '#C9D8D3'} />
            <text
              x="354"
              y="166"
              fill={isDentin ? '#B49A70' : '#C9D8D3'}
              fontWeight={isDentin ? '700' : '500'}
            >
              {labels.dentin}
            </text>

            <line x1="218" y1="176" x2="64" y2="176" stroke="#C9D8D3" strokeWidth="1" />
            <circle cx="218" cy="176" r="3.5" fill={isPulp ? '#B49A70' : '#C57B6E'} />
            <text
              x="16"
              y="180"
              fill={isPulp ? '#B49A70' : '#F5F3ED'}
              fontWeight={isPulp ? '700' : '500'}
            >
              {labels.pulp}
            </text>
          </>
        )}

        <line x1="268" y1="316" x2="348" y2="316" stroke="#C9D8D3" strokeWidth="1" />
        <circle cx="268" cy="316" r="3.5" fill={isRoots ? '#B49A70' : '#C9D8D3'} />
        <text
          x="354"
          y="320"
          fill={isRoots ? '#B49A70' : '#C9D8D3'}
          fontWeight={isRoots ? '700' : '500'}
        >
          {labels.roots}
        </text>
      </g>
    </svg>
  );
}
