'use client';

import React, { useRef, useState } from 'react';
import { ScanLine } from 'lucide-react';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

/**
 * Interactive Optical Scan-to-Mesh Demonstration.
 * Supports slider scrubbing, pointer dragging directly over the viewport,
 * and full English/Tamil localization.
 */
export function DigitalScanVisualizer() {
  const { locale } = useLocale();
  const [scanProgress, setScanProgress] = useState<number>(62);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return;
    const pct = Math.round(
      Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
    );
    setScanProgress(pct);
  };

  const capturedVertices = Math.round((scanProgress / 100) * 1480);

  return (
    <div className="border border-[var(--hairline-light-strong)] bg-[#FAF8F3] p-5 md:p-7 rounded-[2px] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-light)] pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#123D3A] text-[#DECAA6] shrink-0">
            <ScanLine className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-serif text-xl text-[#123D3A] font-medium">
              {locale === 'ta'
                ? 'டிஜிட்டல் ஸ்கேனர் ஒளி அளவீடு விளக்கம்'
                : 'Optical Scan-to-Mesh Demonstration'}
            </h3>
            <p className="text-xs sm:text-sm text-[#4E5955]">
              {locale === 'ta'
                ? 'டிஜிட்டல் 3D பதிவு உருவாக்கத்தைக் காண ஸ்லைடரை நகர்த்தவும்'
                : 'Drag across the arch or adjust the slider to observe digital mesh capture'}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#123D3A]">
          <MonoTelemetry className="text-[#4E5955]">
            {locale === 'ta' ? 'புள்ளிகள்' : 'VERTICES'}: {capturedVertices}
          </MonoTelemetry>
          <span aria-hidden="true" className="text-[#B49A70]">
            ·
          </span>
          <span className="font-mono text-[#6B5836] tabular-nums">
            {scanProgress}% {locale === 'ta' ? 'பதிவானது' : 'Captured'}
          </span>
        </div>
      </div>

      <div
        data-cursor="drag"
        className="relative overflow-hidden bg-[#102523] rounded-[2px] p-4 md:p-6 select-none"
      >
        <svg
          ref={svgRef}
          viewBox="0 0 600 220"
          role="img"
          aria-label={
            locale === 'ta'
              ? 'பற்களின் டிஜிட்டல் 3D மேற்பரப்புப் பதிவைக் காட்டும் கல்வி வரைபடம்'
              : 'Illustrative diagram showing digital triangular surface mesh captured on the left of the optical sweep line and physical tooth arch silhouette on the right'
          }
          className="w-full h-auto cursor-ew-resize touch-none"
          onPointerDown={(e) => {
            draggingRef.current = true;
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerLeave={() => {
            draggingRef.current = false;
          }}
        >
          <defs>
            <clipPath id="digital-mesh-clip">
              <rect x="0" y="0" width={6 * scanProgress} height="220" />
            </clipPath>
          </defs>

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

          <g clipPath="url(#digital-mesh-clip)">
            <rect x="0" y="0" width="600" height="220" fill="#102523" fillOpacity="0.58" />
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
                    fillOpacity="0.84"
                    stroke="#C9D8D3"
                    strokeWidth="1.2"
                  />
                  <line
                    x1={cx}
                    y1={cy - 15}
                    x2={cx + 6}
                    y2={cy + 14}
                    stroke="#B49A70"
                    strokeOpacity="0.75"
                    strokeWidth="0.9"
                  />
                  <line
                    x1={cx - 12}
                    y1={cy - 3}
                    x2={cx + 12}
                    y2={cy - 3}
                    stroke="#B49A70"
                    strokeOpacity="0.75"
                    strokeWidth="0.9"
                  />
                  <circle cx={cx} cy={cy - 15} r="1.8" fill="#DECAA6" />
                </g>
              );
            })}
          </g>

          <line
            x1={6 * scanProgress}
            y1="10"
            x2={6 * scanProgress}
            y2="210"
            stroke="#DECAA6"
            strokeWidth="2"
          />
          <rect
            x={Math.max(0, 6 * scanProgress - 12)}
            y="10"
            width="12"
            height="200"
            fill="#B49A70"
            fillOpacity="0.16"
          />
        </svg>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <label htmlFor="scan-progress-slider" className="text-sm font-medium text-[#202523]">
          {locale === 'ta'
            ? 'டிஜிட்டல் ஸ்கேன் முன்னேற்றத்தை மாற்றவும்:'
            : 'Adjust optical scan progression:'}
        </label>
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 flex-1 max-w-md">
          <input
            id="scan-progress-slider"
            type="range"
            min={0}
            max={100}
            value={scanProgress}
            onChange={(e) => setScanProgress(Number(e.target.value))}
            onInput={(e) =>
              setScanProgress(Number((e.target as HTMLInputElement).value))
            }
            className="w-full min-w-[140px] flex-1 accent-[#123D3A] min-h-[44px] cursor-pointer"
          />
          <button
            type="button"
            onClick={() => setScanProgress((p) => (p >= 95 ? 25 : 100))}
            className="min-h-[44px] px-4 py-2 text-sm font-medium border border-[#123D3A] text-[#123D3A] rounded-[4px] hover:bg-[#123D3A] hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            {scanProgress >= 95
              ? locale === 'ta'
                ? 'மீட்டமைக்கவும்'
                : 'Reset view'
              : locale === 'ta'
              ? 'முழுமையாக்கு'
              : 'Complete scan'}
          </button>
        </div>
      </div>
    </div>
  );
}
