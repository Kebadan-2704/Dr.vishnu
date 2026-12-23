'use client';

import React from 'react';
import type { SupportedLocale } from '@/types/governance';

export type ImplantPartId = 'crown' | 'abutment' | 'fixture';

interface ImplantDiagramSvgProps {
  readonly selectedPart: ImplantPartId;
  readonly onSelectPart: (part: ImplantPartId) => void;
  readonly exploded: boolean;
  readonly locale?: SupportedLocale;
}

export function ImplantDiagramSvg({
  selectedPart,
  onSelectPart,
  exploded,
  locale = 'en',
}: ImplantDiagramSvgProps) {
  const crownY = exploded ? 24 : 58;
  const abutmentY = exploded ? 132 : 122;
  const fixtureY = exploded ? 216 : 162;

  const labels =
    locale === 'ta'
      ? {
          crest: 'ஈறு & எலும்பு மட்டம்',
          crown: 'கிரீடம்',
          abutment: 'அபட்மென்ட்',
          fixture: 'வேர்',
        }
      : {
          crest: 'Gingival & bone crest reference',
          crown: 'Crown',
          abutment: 'Abutment',
          fixture: 'Fixture',
        };

  return (
    <svg
      viewBox="0 0 420 400"
      role="img"
      aria-label={
        locale === 'ta'
          ? 'பல் கிரீடம், அபட்மென்ட் மற்றும் எலும்பில் பொருந்தும் இம்பிளான்ட் வேர் வரைபடம்'
          : 'Annotated dental implant restoration showing prosthetic crown, abutment connector, and bone-anchored fixture'
      }
      className="w-full max-w-[360px] mx-auto h-auto select-none"
    >
      {/* Vertical surgical guidance centerline */}
      <line
        x1="210"
        y1="14"
        x2="210"
        y2="380"
        stroke="rgba(180, 154, 112, 0.35)"
        strokeDasharray="4 4"
      />

      {/* Bone level reference */}
      <path
        d="M52 210C106 202 146 218 210 214C274 218 314 202 368 210"
        fill="none"
        stroke="rgba(201, 216, 211, 0.35)"
        strokeWidth="1.5"
      />
      <text x="54" y="200" fill="rgba(201, 216, 211, 0.65)" fontSize="10" fontFamily="sans-serif">
        {labels.crest}
      </text>

      {/* Crown */}
      <g
        transform={`translate(0, ${crownY})`}
        onClick={() => onSelectPart('crown')}
        className="cursor-pointer transition-transform duration-300"
      >
        <path
          d="M168 18C168 0 252 0 252 18L244 68C234 74 186 74 176 68L168 18Z"
          fill={selectedPart === 'crown' ? '#FFFFFF' : '#F5F3ED'}
          stroke={selectedPart === 'crown' ? '#B49A70' : '#C9D8D3'}
          strokeWidth={selectedPart === 'crown' ? 2.5 : 1.5}
        />
        <line x1="252" y1="36" x2="324" y2="36" stroke="#F5F3ED" strokeWidth="1" />
        <text x="330" y="40" fill={selectedPart === 'crown' ? '#B49A70' : '#F5F3ED'} fontSize="12" fontFamily="sans-serif">
          {labels.crown}
        </text>
      </g>

      {/* Abutment */}
      <g
        transform={`translate(0, ${abutmentY})`}
        onClick={() => onSelectPart('abutment')}
        className="cursor-pointer transition-transform duration-300"
      >
        <path
          d="M190 6H230L224 42H196L190 6Z"
          fill={selectedPart === 'abutment' ? '#C9D8D3' : '#9EB5AE'}
          stroke={selectedPart === 'abutment' ? '#FFFFFF' : '#123D3A'}
          strokeWidth={selectedPart === 'abutment' ? 2 : 1.25}
        />
        <line x1="230" y1="24" x2="324" y2="24" stroke="#C9D8D3" strokeWidth="1" />
        <text x="330" y="28" fill={selectedPart === 'abutment' ? '#B49A70' : '#F5F3ED'} fontSize="12" fontFamily="sans-serif">
          {labels.abutment}
        </text>
      </g>

      {/* Fixture */}
      <g
        transform={`translate(0, ${fixtureY})`}
        onClick={() => onSelectPart('fixture')}
        className="cursor-pointer transition-transform duration-300"
      >
        <rect
          x="192"
          y="0"
          width="36"
          height="136"
          rx="10"
          fill={selectedPart === 'fixture' ? '#B49A70' : '#8A7B5C'}
          stroke={selectedPart === 'fixture' ? '#FFFFFF' : '#DFCFAF'}
          strokeWidth={selectedPart === 'fixture' ? 2.25 : 1.25}
        />
        <path
          d="M192 22H228M192 40H228M192 58H228M192 76H228M192 94H228M192 112H228"
          stroke="#102523"
          strokeWidth="2"
        />
        <line x1="228" y1="68" x2="324" y2="68" stroke="#B49A70" strokeWidth="1" />
        <text x="330" y="72" fill={selectedPart === 'fixture' ? '#B49A70' : '#F5F3ED'} fontSize="12" fontFamily="sans-serif">
          {labels.fixture}
        </text>
      </g>
    </svg>
  );
}
