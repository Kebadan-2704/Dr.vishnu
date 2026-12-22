'use client';

import React, { useState } from 'react';
import { Layers } from 'lucide-react';

type CbctPlane = 'axial' | 'sagittal' | 'coronal';

const planeDetails: Record<
  CbctPlane,
  {
    readonly label: string;
    readonly orientation: string;
    readonly explanation: string;
  }
> = {
  axial: {
    label: 'Axial View',
    orientation: 'Horizontal cross-section (top-down slice)',
    explanation:
      'Displays the U-shaped jaw arch from above, allowing clinicians to examine root canal counts, bone width, and root symmetry.',
  },
  sagittal: {
    label: 'Sagittal View',
    orientation: 'Side-to-side longitudinal slice',
    explanation:
      'Shows front-to-back root curvature, sinus floor position, and available vertical bone height when evaluating specific sites.',
  },
  coronal: {
    label: 'Coronal View',
    orientation: 'Front-facing cross-sectional slice',
    explanation:
      'Reveals buccal-to-lingual bone thickness and nerve canal proximity in cross-section for careful preoperative planning.',
  },
};

/**
 * Experience D: Synthetic Educational CBCT Multiplanar Diagram
 * Explicitly designed for patient comprehension only — never a diagnostic DICOM viewer.
 */
export function CbctEducationalDiagram() {
  const [plane, setPlane] = useState<CbctPlane>('axial');
  const active = planeDetails[plane];

  return (
    <div className="border border-[var(--hairline-light)] bg-white p-6 md:p-8 rounded-[4px]">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline-light)] pb-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#F5F3ED] text-[#123D3A]">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-serif text-xl text-[#123D3A] font-medium">
              CBCT Multiplanar Perspectives (Educational Diagram)
            </h3>
            <p className="text-sm text-[#4E5955]">
              Synthetic schematic only — ordered solely when clinically necessary
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7 bg-[#102523] rounded-[4px] p-5">
          <svg
            viewBox="0 0 360 220"
            role="img"
            aria-label={`Synthetic educational CBCT ${active.label} diagram`}
            className="w-full h-auto"
          >
            {/* Coordinate frame */}
            <rect x="20" y="16" width="320" height="188" fill="none" stroke="#C9D8D3" strokeOpacity="0.22" />
            <line x1="180" y1="16" x2="180" y2="204" stroke="#B49A70" strokeOpacity="0.45" strokeDasharray="3 3" />
            <line x1="20" y1="110" x2="340" y2="110" stroke="#B49A70" strokeOpacity="0.45" strokeDasharray="3 3" />

            {plane === 'axial' && (
              <g>
                <path
                  d="M96 168C104 78 142 52 180 52C218 52 256 78 264 168C242 174 226 154 220 120C214 94 198 86 180 86C162 86 146 94 140 120C134 154 118 174 96 168Z"
                  fill="#C9D8D3"
                  fillOpacity="0.16"
                  stroke="#C9D8D3"
                  strokeWidth="1.5"
                />
                {[126, 146, 168, 192, 214, 234].map((x, idx) => (
                  <circle
                    key={idx}
                    cx={x}
                    cy={68 + Math.abs(x - 180) * 0.48}
                    r="7.5"
                    fill="#F5F3ED"
                    fillOpacity="0.88"
                    stroke="#B49A70"
                    strokeWidth="1.25"
                  />
                ))}
              </g>
            )}

            {plane === 'sagittal' && (
              <g>
                {/* Jawbone longitudinal profile */}
                <path
                  d="M72 170C76 112 122 104 282 114L290 176H72Z"
                  fill="#C9D8D3"
                  fillOpacity="0.16"
                  stroke="#C9D8D3"
                  strokeWidth="1.5"
                />
                {[120, 174, 228].map((x, idx) => (
                  <g key={idx}>
                    <rect x={x} y="62" width="28" height="34" rx="6" fill="#F5F3ED" fillOpacity="0.88" />
                    <path
                      d={`M${x + 6} 96L${x + 10} 148M${x + 22} 96L${x + 18} 148`}
                      stroke="#B49A70"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                ))}
              </g>
            )}

            {plane === 'coronal' && (
              <g>
                {/* Cross-sectional alveolar ridge & molar */}
                <path
                  d="M132 192C130 120 148 96 180 96C212 96 230 120 228 192Z"
                  fill="#C9D8D3"
                  fillOpacity="0.18"
                  stroke="#C9D8D3"
                  strokeWidth="1.5"
                />
                <path
                  d="M150 66C150 42 210 42 210 66C208 92 198 118 194 148C188 152 184 128 180 112C176 128 172 152 166 148C162 118 152 92 150 66Z"
                  fill="#F5F3ED"
                  fillOpacity="0.9"
                  stroke="#123D3A"
                  strokeWidth="1.5"
                />
                <circle cx="180" cy="172" r="7" fill="none" stroke="#B49A70" strokeWidth="1.75" />
                <text x="194" y="176" fill="#B49A70" fontSize="10" fontFamily="sans-serif">
                  Anatomical landmark
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="md:col-span-5 space-y-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="CBCT anatomical planes">
            {(Object.keys(planeDetails) as CbctPlane[]).map((key) => {
              const selected = plane === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setPlane(key)}
                  className={`min-h-[44px] px-4 py-2 text-sm font-medium rounded-[4px] border transition-colors ${
                    selected
                      ? 'bg-[#123D3A] text-white border-[#123D3A]'
                      : 'bg-[#F5F3ED] text-[#123D3A] border-[var(--hairline-light-strong)] hover:bg-[#E1EAE6]'
                  }`}
                >
                  {planeDetails[key].label}
                </button>
              );
            })}
          </div>
          <div className="pt-2 border-t border-[var(--hairline-light)]">
            <p className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
              {active.orientation}
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#202523]">
              {active.explanation}
            </p>
            <p className="mt-3 text-xs text-[#4E5955] italic">
              Note: CBCT is recommended strictly according to clinical necessity—not as a routine requirement for every patient.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
