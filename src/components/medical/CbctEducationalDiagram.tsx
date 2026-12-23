'use client';

import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

type CbctPlane = 'axial' | 'sagittal' | 'coronal';

const planeDetails: Record<
  CbctPlane,
  {
    readonly label: { readonly en: string; readonly ta: string };
    readonly orientation: { readonly en: string; readonly ta: string };
    readonly explanation: { readonly en: string; readonly ta: string };
    readonly sliceAxis: { readonly en: string; readonly ta: string };
  }
> = {
  axial: {
    label: { en: 'Axial View', ta: 'கிடைமட்டத் தளம் (Axial)' },
    orientation: {
      en: 'Horizontal cross-section (top-down slice)',
      ta: 'மேலிருந்து கீழாகப் பார்க்கும் குறுக்குவெட்டுத் தோற்றம்',
    },
    sliceAxis: { en: 'Z-AXIS DEPTH', ta: 'Z-அச்சு ஆழம்' },
    explanation: {
      en: 'Displays the U-shaped jaw arch from above, allowing clinicians to inspect root canal counts, bone width, and root symmetry across depths.',
      ta: 'தாடை வளைவை மேலிருந்து காண்பித்து, வேர் குழாய்களின் எண்ணிக்கை மற்றும் எலும்பு அகலத்தைத் துல்லியமாக மதிப்பீடு செய்ய உதவுகிறது.',
    },
  },
  sagittal: {
    label: { en: 'Sagittal View', ta: 'பக்கவாட்டுத் தளம் (Sagittal)' },
    orientation: {
      en: 'Side-to-side longitudinal slice',
      ta: 'முன்புறத்திலிருந்து பின்புறமாகப் பார்க்கும் நீள்வெட்டுத் தோற்றம்',
    },
    sliceAxis: { en: 'X-AXIS OFFSET', ta: 'X-அச்சு நிலை' },
    explanation: {
      en: 'Shows front-to-back root curvature, sinus floor position, and available vertical bone height when evaluating specific sites.',
      ta: 'வேர்களின் வளைவு, சைனஸ் தளம் மற்றும் உயர எலும்பு அளவை பக்கவாட்டில் தெளிவாகக் காண உதவுகிறது.',
    },
  },
  coronal: {
    label: { en: 'Coronal View', ta: 'முன்புறத் தளம் (Coronal)' },
    orientation: {
      en: 'Front-facing cross-sectional slice',
      ta: 'முன்புறத்திலிருந்து பார்க்கும் குறுக்குவெட்டுத் தோற்றம்',
    },
    sliceAxis: { en: 'Y-AXIS PLANE', ta: 'Y-அச்சு தளம்' },
    explanation: {
      en: 'Reveals buccal-to-lingual bone thickness and nerve canal proximity in cross-section for careful preoperative planning.',
      ta: 'கன்னம் முதல் நாக்கு வரையிலான எலும்பு தடிமன் மற்றும் நரம்பு அருகாமையைப் பாதுகாப்பாகத் திட்டமிட உதவுகிறது.',
    },
  },
};

const DEPTH_PRESETS = [-4, -2, 0, 2, 4] as const;

/**
 * Interactive Multiplanar CBCT Educational Diagram with real-time slice-depth scrubber
 * and direct millimeter preset controls. Synthetic educational diagram only.
 */
export function CbctEducationalDiagram() {
  const { locale } = useLocale();
  const [plane, setPlane] = useState<CbctPlane>('axial');
  const [sliceMm, setSliceMm] = useState<number>(0);
  const active = planeDetails[plane];

  const normalizedDepth = sliceMm / 4; // -1 to +1
  const canalRadius = 2.6 + (1 - Math.abs(normalizedDepth)) * 1.4;
  const crossLineY = 110 + normalizedDepth * 34;
  const crossLineX = 180 + normalizedDepth * 42;
  const formattedMm = sliceMm > 0 ? `+${sliceMm.toFixed(1)}` : sliceMm.toFixed(1);

  return (
    <div className="border border-[var(--hairline-light-strong)] bg-[#FAF8F3] p-5 md:p-7 rounded-[2px] space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline-light)] pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#123D3A] text-[#DECAA6] shrink-0">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-serif text-xl text-[#123D3A] font-medium">
              {locale === 'ta'
                ? 'CBCT முப்பரிமாணத் தள விளக்கம் (கல்வி வரைபடம்)'
                : 'CBCT Multiplanar Perspectives (Educational Diagram)'}
            </h3>
            <p className="text-xs sm:text-sm text-[#4E5955]">
              {locale === 'ta'
                ? 'மாதிரி கல்வி வரைபடம் — மருத்துவத் தேவை உள்ளபோது மட்டுமே பரிந்துரைக்கப்படும்'
                : 'Synthetic schematic only — ordered solely when clinically necessary'}
            </p>
          </div>
        </div>
        <MonoTelemetry className="text-[#6B5836]">
          {active.sliceAxis[locale]}: {formattedMm} MM
        </MonoTelemetry>
      </div>

      {/* Stack cleanly up to 1024px so 768px portrait tablet never cramps side columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 bg-[#102523] rounded-[2px] p-4 space-y-3">
          <svg
            viewBox="0 0 360 220"
            role="img"
            aria-label={
              locale === 'ta'
                ? `${active.label.ta} CBCT கல்வி வரைபடம் (${formattedMm} மி.மீ)`
                : `Synthetic educational CBCT ${active.label.en} diagram at ${sliceMm.toFixed(1)} mm offset`
            }
            className="w-full h-auto"
          >
            {/* Precision Coordinate Frame */}
            <rect
              x="18"
              y="14"
              width="324"
              height="192"
              fill="none"
              stroke="#C9D8D3"
              strokeOpacity="0.22"
            />
            <line
              x1={crossLineX}
              y1="14"
              x2={crossLineX}
              y2="206"
              stroke="#B49A70"
              strokeOpacity="0.55"
              strokeDasharray="3 3"
            />
            <line
              x1="18"
              y1={crossLineY}
              x2="342"
              y2={crossLineY}
              stroke="#B49A70"
              strokeOpacity="0.55"
              strokeDasharray="3 3"
            />

            {plane === 'axial' && (
              <g>
                <path
                  d={`M${96 - normalizedDepth * 4} 168C104 78 142 52 180 52C218 52 256 78 ${264 + normalizedDepth * 4} 168C242 174 226 154 220 120C214 94 198 86 180 86C162 86 146 94 140 120C134 154 118 174 ${96 - normalizedDepth * 4} 168Z`}
                  fill="#C9D8D3"
                  fillOpacity="0.16"
                  stroke="#C9D8D3"
                  strokeWidth="1.5"
                />
                {[126, 146, 168, 192, 214, 234].map((x, idx) => {
                  const cy = 68 + Math.abs(x - 180) * 0.48 - normalizedDepth * 3;
                  const rx = 7.4 - Math.abs(normalizedDepth) * 1.1;
                  return (
                    <g key={idx}>
                      <circle
                        cx={x}
                        cy={cy}
                        r={rx}
                        fill="#F5F3ED"
                        fillOpacity="0.86"
                        stroke="#B49A70"
                        strokeWidth="1.2"
                      />
                      <circle
                        cx={x}
                        cy={cy}
                        r={canalRadius * 0.6}
                        fill="#102523"
                        stroke="#DECAA6"
                        strokeWidth="0.9"
                      />
                    </g>
                  );
                })}
              </g>
            )}

            {plane === 'sagittal' && (
              <g>
                <path
                  d={`M72 170C76 ${112 - normalizedDepth * 6} 122 104 282 114L290 176H72Z`}
                  fill="#C9D8D3"
                  fillOpacity="0.16"
                  stroke="#C9D8D3"
                  strokeWidth="1.5"
                />
                {[120, 174, 228].map((x, idx) => {
                  const shiftX = x + normalizedDepth * 8;
                  return (
                    <g key={idx}>
                      <rect
                        x={shiftX}
                        y="62"
                        width="28"
                        height="34"
                        rx="6"
                        fill="#F5F3ED"
                        fillOpacity="0.88"
                      />
                      <path
                        d={`M${shiftX + 6} 96L${shiftX + 10} 148M${shiftX + 22} 96L${shiftX + 18} 148`}
                        stroke="#B49A70"
                        strokeWidth={canalRadius * 0.85}
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}
              </g>
            )}

            {plane === 'coronal' && (
              <g>
                <path
                  d={`M${132 - normalizedDepth * 5} 192C130 120 148 96 180 96C212 96 230 120 ${228 + normalizedDepth * 5} 192Z`}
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
                <circle
                  cx={180 + normalizedDepth * 6}
                  cy={172 - normalizedDepth * 3}
                  r="7"
                  fill="none"
                  stroke="#DECAA6"
                  strokeWidth="1.75"
                />
                <text
                  x={194 + normalizedDepth * 6}
                  y={176 - normalizedDepth * 3}
                  fill="#DECAA6"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {locale === 'ta' ? 'நரம்புப் பகுதி' : 'Landmark'}
                </text>
              </g>
            )}
          </svg>

          {/* Slice Depth Scrubber + Direct Millimeter Step Buttons */}
          <div className="pt-2 border-t border-[var(--hairline-dark)] space-y-2 text-xs text-[#C9D8D3]">
            <div className="flex items-center gap-3">
              <label
                htmlFor="cbct-slice-depth"
                className="font-mono text-[11px] uppercase tracking-wider text-[#DECAA6] shrink-0"
              >
                {locale === 'ta' ? 'தள ஆழம்' : 'Slice Depth'}
              </label>
              <input
                id="cbct-slice-depth"
                type="range"
                min={-4}
                max={4}
                step={0.5}
                value={sliceMm}
                onChange={(e) => setSliceMm(Number(e.target.value))}
                onInput={(e) =>
                  setSliceMm(Number((e.target as HTMLInputElement).value))
                }
                className="w-full accent-[#B49A70] min-h-[36px] cursor-pointer"
              />
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-1.5"
              role="group"
              aria-label={locale === 'ta' ? 'மி.மீ ஆழத் தேர்வுகள்' : 'Quick slice offset presets'}
            >
              {DEPTH_PRESETS.map((val) => {
                const activePreset = sliceMm === val;
                const label = val > 0 ? `+${val}` : `${val}`;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSliceMm(val)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-[2px] font-mono text-[11px] border transition-colors cursor-pointer ${
                      activePreset
                        ? 'bg-[#B49A70] text-[#102523] border-[#B49A70] font-semibold'
                        : 'bg-[#15312E] text-[#C9D8D3] border-[var(--hairline-dark)] hover:text-white'
                    }`}
                  >
                    {label} mm
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label={locale === 'ta' ? 'CBCT தளங்கள்' : 'CBCT anatomical planes'}
          >
            {(Object.keys(planeDetails) as CbctPlane[]).map((key) => {
              const selected = plane === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setPlane(key)}
                  className={`min-h-[44px] px-3.5 py-2 text-sm font-medium rounded-[2px] border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#123D3A] text-white border-[#123D3A]'
                      : 'bg-white text-[#123D3A] border-[var(--hairline-light-strong)] hover:bg-[#E1EAE6]'
                  }`}
                >
                  {planeDetails[key].label[locale]}
                </button>
              );
            })}
          </div>
          <div className="pt-3 border-t border-[var(--hairline-light)]">
            <p className="text-xs uppercase tracking-wider text-[#6B5836] font-semibold">
              {active.orientation[locale]}
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#202523]">
              {active.explanation[locale]}
            </p>
            <p className="mt-3 text-xs text-[#4E5955] italic">
              {locale === 'ta'
                ? 'குறிப்பு: அனைத்து நோயாளிகளுக்கும் வழக்கமான தேவையாக இல்லாமல் மருத்துவத் தேவைக்கேற்பவே CBCT பரிந்துரைக்கப்படும்.'
                : 'Note: CBCT is recommended strictly according to clinical necessity—not as a routine requirement for every patient.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
