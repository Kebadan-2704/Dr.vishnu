'use client';

import React, { useState } from 'react';
import { ScanLine } from 'lucide-react';

/**
 * Experience C: Illustrative Digital Scan Experience
 * Demonstrates how optical intraoral scanning captures a physical dental arch
 * into a 3D triangulated digital surface mesh.
 */
export function DigitalScanVisualizer() {
  const [scanProgress, setScanProgress] = useState<number>(62);

  return (
    <div className="border border-[var(--hairline-light)] bg-white p-6 md:p-8 rounded-[4px]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-light)] pb-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#F5F3ED] text-[#123D3A]">
            <ScanLine className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-serif text-xl text-[#123D3A] font-medium">
              Optical Scan-to-Mesh Demonstration
            </h3>
            <p className="text-sm text-[#4E5955]">
              Illustrative educational model showing surface capture progression
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-[#123D3A]">
          <span>Physical Anatomy</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#6B5836]">{scanProgress}% Captured</span>
        </div>
      </div>

      <div className="relative overflow-hidden bg-[#102523] rounded-[4px] p-4 md:p-6">
        <svg
          viewBox="0 0 600 220"
          role="img"
          aria-label="Illustrative diagram showing digital triangular surface mesh captured on the left of the optical sweep line and physical tooth arch silhouette on the right"
          className="w-full h-auto"
        >
          <defs>
            <clipPath id="digital-mesh-clip">
              <rect x="0" y="0" width={6 * scanProgress} height="220" />
            </clipPath>
          </defs>

          {/* Base Physical Arch Illustration */}
          <g>
            <path
              d="M84 166C106 72 194 42 300 42C406 42 494 72 516 166C466 178 424 166 400 124C372 86 338 78 300 78C262 78 228 86 200 124C176 166 134 178 84 166Z"
              fill="#F5F3ED"
              fillOpacity="0.12"
              stroke="#C9D8D3"
              strokeWidth="1.5"
            />
            {[124, 158, 194, 232, 272, 312, 350, 388, 424, 460].map((cx, i) => {
              const distFromCenter = Math.abs(cx - 292) / 170;
              const cy = 62 + distFromCenter * distFromCenter * 78;
              return (
                <ellipse
                  key={i}
                  cx={cx}
                  cy={cy}
                  rx="13"
                  ry="16"
                  fill="#F5F3ED"
                  fillOpacity="0.88"
                  stroke="#123D3A"
                  strokeWidth="1"
                />
              );
            })}
          </g>

          {/* Digital Triangulated Mesh Overlay */}
          <g clipPath="url(#digital-mesh-clip)">
            <rect x="0" y="0" width="600" height="220" fill="#102523" fillOpacity="0.55" />
            <path
              d="M84 166C106 72 194 42 300 42C406 42 494 72 516 166C466 178 424 166 400 124C372 86 338 78 300 78C262 78 228 86 200 124C176 166 134 178 84 166Z"
              fill="none"
              stroke="#B49A70"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            {[124, 158, 194, 232, 272, 312, 350, 388, 424, 460].map((cx, i) => {
              const distFromCenter = Math.abs(cx - 292) / 170;
              const cy = 62 + distFromCenter * distFromCenter * 78;
              return (
                <g key={`mesh-${i}`}>
                  <polygon
                    points={`${cx},${cy - 15} ${cx + 12},${cy - 3} ${cx + 6},${cy + 14} ${cx - 8},${cy + 14} ${cx - 12},${cy - 3}`}
                    fill="#123D3A"
                    fillOpacity="0.8"
                    stroke="#C9D8D3"
                    strokeWidth="1.2"
                  />
                  <line x1={cx} y1={cy - 15} x2={cx + 6} y2={cy + 14} stroke="#B49A70" strokeOpacity="0.7" strokeWidth="0.9" />
                  <line x1={cx - 12} y1={cy - 3} x2={cx + 12} y2={cy - 3} stroke="#B49A70" strokeOpacity="0.7" strokeWidth="0.9" />
                </g>
              );
            })}
          </g>

          {/* Optical Scanner Sweep Plane */}
          <line
            x1={6 * scanProgress}
            y1="14"
            x2={6 * scanProgress}
            y2="206"
            stroke="#B49A70"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <label htmlFor="scan-progress-slider" className="text-sm font-medium text-[#202523]">
          Adjust optical scan progression:
        </label>
        <div className="flex items-center gap-4 flex-1 max-w-md">
          <input
            id="scan-progress-slider"
            type="range"
            min={0}
            max={100}
            value={scanProgress}
            onChange={(e) => setScanProgress(Number(e.target.value))}
            className="w-full accent-[#123D3A] min-h-[44px] cursor-pointer"
          />
          <button
            type="button"
            onClick={() => setScanProgress((p) => (p >= 95 ? 25 : 100))}
            className="min-h-[44px] px-4 py-2 text-sm font-medium border border-[#123D3A] text-[#123D3A] rounded-[4px] hover:bg-[#123D3A] hover:text-white transition-colors shrink-0"
          >
            {scanProgress >= 95 ? 'Reset view' : 'Complete scan'}
          </button>
        </div>
      </div>
    </div>
  );
}
