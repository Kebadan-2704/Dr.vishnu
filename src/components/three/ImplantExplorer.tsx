'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Expand, Eye, Minimize2, RotateCcw, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';
import {
  ImplantDiagramSvg,
  type ImplantPartId,
} from '@/components/medical/ImplantDiagramSvg';
import {
  useWebGLSupport,
  WebGLErrorBoundary,
} from '@/components/three/webgl-utils';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';
import { useLocale } from '@/hooks/use-locale';

const LazyImplantCanvas = dynamic(
  () =>
    import('@/components/three/ImplantExplorerCanvas').then(
      (mod) => mod.ImplantExplorerCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[360px] items-center justify-center bg-[#102523] text-sm text-[#C9D8D3]">
        Loading dental implant explorer…
      </div>
    ),
  }
);

const partInfo: Record<
  ImplantPartId,
  {
    readonly title: { readonly en: string; readonly ta: string };
    readonly shortLabel: { readonly en: string; readonly ta: string };
    readonly role: { readonly en: string; readonly ta: string };
    readonly explanation: { readonly en: string; readonly ta: string };
  }
> = {
  crown: {
    title: { en: 'Prosthetic Crown', ta: 'செயற்கைப் பல் கிரீடம்' },
    shortLabel: { en: 'Crown', ta: 'கிரீடம்' },
    role: {
      en: 'Visible Chewing & Aesthetic Tooth Surface',
      ta: 'வெளிப்புற மெல்லும் & தோற்றப் பகுதி',
    },
    explanation: {
      en: 'Custom-crafted ceramic or layered restoration shaped to harmonize with neighboring teeth and balanced bite contacts.',
      ta: 'அருகிலுள்ள பற்களின் நிறம் மற்றும் கடிப்பு சமநிலையுடன் பொருந்துமாறு வடிவமைக்கப்படும் பீங்கான் கிரீடம்.',
    },
  },
  abutment: {
    title: { en: 'Connecting Abutment', ta: 'இணைக்கும் அபட்மென்ட்' },
    shortLabel: { en: 'Abutment', ta: 'அபட்மென்ட்' },
    role: {
      en: 'Precision Collar Through the Gumline',
      ta: 'ஈறு வழியாக இணையும் துல்லியப் பகுதி',
    },
    explanation: {
      en: 'Connects the underlying implant fixture securely to the prosthetic crown while supporting a clean soft-tissue seal.',
      ta: 'தாடை எலும்பு வேருக்கும் மேலுள்ள கிரீடத்திற்கும் இடையே உறுதியான இணைப்பை வழங்குகிறது.',
    },
  },
  fixture: {
    title: { en: 'Implant Fixture', ta: 'இம்பிளான்ட் வேர் (ஃபிக்ஸ்சர்)' },
    shortLabel: { en: 'Fixture', ta: 'வேர்' },
    role: {
      en: 'Biocompatible Root Replacement in Bone',
      ta: 'தாடை எலும்பில் பொருத்தப்படும் உயிரியல் வேர்',
    },
    explanation: {
      en: 'A threaded cylindrical post placed carefully into the jawbone to anchor the restoration once bone healing has stabilized.',
      ta: 'தாடை எலும்புடன் இயற்கையாக ஒன்றிணையும் வகையில் கவனமாகப் பொருத்தப்படும் மருத்துவத் திருகு வேர்.',
    },
  },
};

export function ImplantExplorer() {
  const { locale } = useLocale();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [selectedPart, setSelectedPart] = useState<ImplantPartId>('fixture');
  const [exploded, setExploded] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [rotationDelta, setRotationDelta] = useState<number>(0);
  const [zoomStep, setZoomStep] = useState<number>(0);
  const [resetSignal, setResetSignal] = useState<number>(0);
  const webglAvailable = useWebGLSupport();
  const [nearViewport, setNearViewport] = useState<boolean>(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNearViewport(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearViewport(true);
          obs.disconnect();
        }
      },
      { rootMargin: '220px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const show3D =
    viewMode === '3d' && webglAvailable && !prefersReducedMotion && nearViewport;
  const active = partInfo[selectedPart];

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
    >
      <div className="lg:col-span-7 flex flex-col border border-[var(--hairline-dark)] rounded-[2px] bg-[#102523] overflow-hidden">
        {/* Flex-wrap toolbar so nothing ever clips horizontally at 320px */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 border-b border-[var(--hairline-dark)]">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              aria-pressed={exploded}
              className={`min-h-[42px] px-2.5 sm:px-3.5 py-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium rounded-[2px] border transition-colors cursor-pointer whitespace-nowrap ${
                exploded
                  ? 'bg-[#B49A70] text-[#102523] border-[#B49A70]'
                  : 'bg-[#173532] text-[#F5F3ED] border-[var(--hairline-dark)]'
              }`}
            >
              {exploded ? (
                <Minimize2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Expand className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {exploded
                  ? locale === 'ta'
                    ? 'பாகங்களை இணைக்கவும்'
                    : 'Assemble Components'
                  : locale === 'ta'
                  ? 'பிரித்துக் காண்க'
                  : 'Explode View'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode((m) => (m === '3d' ? '2d' : '3d'))}
              className="min-h-[42px] px-2.5 sm:px-3 py-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium rounded-[2px] border border-[var(--hairline-dark)] bg-[#173532] text-[#C9D8D3] hover:text-white cursor-pointer whitespace-nowrap"
            >
              <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {viewMode === '3d' && webglAvailable
                  ? locale === 'ta'
                    ? '2D வரைபடம்'
                    : '2D Schematic'
                  : locale === 'ta'
                  ? '3D ஆய்வு'
                  : '3D Explorer'}
              </span>
            </button>
          </div>

          {show3D && (
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                aria-label={locale === 'ta' ? 'இம்பிளான்ட் மாதிரியைப் பெரிதாக்கவும்' : 'Zoom in implant model'}
                onClick={() => setZoomStep((z) => Math.min(2, z + 1))}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-[2px] border border-[var(--hairline-dark)] text-[#C9D8D3] hover:text-white cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={locale === 'ta' ? 'இம்பிளான்ட் மாதிரியைச் சிறிதாக்கவும்' : 'Zoom out implant model'}
                onClick={() => setZoomStep((z) => Math.max(-2, z - 1))}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-[2px] border border-[var(--hairline-dark)] text-[#C9D8D3] hover:text-white cursor-pointer"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={locale === 'ta' ? 'இம்பிளான்ட் மாதிரியை இடப்புறம் சுழற்றவும்' : 'Rotate implant model left'}
                onClick={() => setRotationDelta((r) => r - Math.PI / 6)}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-[2px] border border-[var(--hairline-dark)] text-[#C9D8D3] hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={locale === 'ta' ? 'இம்பிளான்ட் மாதிரியை வலப்புறம் சுழற்றவும்' : 'Rotate implant model right'}
                onClick={() => setRotationDelta((r) => r + Math.PI / 6)}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-[2px] border border-[var(--hairline-dark)] text-[#C9D8D3] hover:text-white cursor-pointer"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setRotationDelta(0);
                  setZoomStep(0);
                  setResetSignal((s) => s + 1);
                }}
                className="min-h-[40px] px-2.5 text-xs font-medium rounded-[2px] border border-[var(--hairline-dark)] text-[#C9D8D3] hover:text-white cursor-pointer"
              >
                {locale === 'ta' ? 'மீட்டமை' : 'Reset'}
              </button>
            </div>
          )}
        </div>

        <div
          data-cursor={show3D ? 'drag 3d' : 'inspect'}
          className="relative flex-1 min-h-[360px] flex items-center justify-center p-4"
        >
          {show3D ? (
            <WebGLErrorBoundary
              fallback={
                <ImplantDiagramSvg
                  selectedPart={selectedPart}
                  onSelectPart={setSelectedPart}
                  exploded={exploded}
                  locale={locale}
                />
              }
            >
              <LazyImplantCanvas
                selectedPart={selectedPart}
                onSelectPart={setSelectedPart}
                exploded={exploded}
                rotationDelta={rotationDelta}
                zoomStep={zoomStep}
                resetSignal={resetSignal}
                onContextLost={() => setViewMode('2d')}
              />
            </WebGLErrorBoundary>
          ) : (
            <ImplantDiagramSvg
              selectedPart={selectedPart}
              onSelectPart={setSelectedPart}
              exploded={exploded}
              locale={locale}
            />
          )}
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col justify-between bg-[#15312E] border border-[var(--hairline-dark)] rounded-[2px] p-6 md:p-8 text-[#F5F3ED]">
        <div>
          <MonoTelemetry className="text-[#DECAA6]">
            {locale === 'ta'
              ? 'மூன்று-நிலை இம்பிளான்ட் கட்டமைப்பு'
              : 'THREE-COMPONENT ARCHITECTURE'}
          </MonoTelemetry>
          <div
            className="mt-4 flex flex-wrap gap-2"
            role="tablist"
            aria-label={locale === 'ta' ? 'இம்பிளான்ட் பாகங்கள்' : 'Implant components'}
          >
            {(['crown', 'abutment', 'fixture'] as ImplantPartId[]).map((id) => {
              const selected = selectedPart === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedPart(id)}
                  className={`min-h-[44px] px-4 py-2 rounded-[2px] border text-sm font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#F5F3ED] text-[#102523] border-[#F5F3ED]'
                      : 'bg-[#102523]/70 text-[#C9D8D3] border-[var(--hairline-dark)] hover:bg-[#123D3A]'
                  }`}
                >
                  {partInfo[id].shortLabel[locale]}
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-[var(--hairline-dark)]" role="tabpanel">
            <p className="text-xs uppercase tracking-wider text-[#DECAA6]">
              {active.role[locale]}
            </p>
            <h3 className="mt-1 font-serif text-3xl text-white font-medium">
              {active.title[locale]}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#F5F3ED]/92">
              {active.explanation[locale]}
            </p>
          </div>
        </div>

        <p className="mt-6 pt-4 border-t border-[var(--hairline-dark)] text-xs text-[#C9D8D3]/80">
          {locale === 'ta'
            ? 'முதலில் இயற்கைப் பல்லைப் பாதுகாக்கும் வாய்ப்புகளே மதிப்பிடப்படும்; எலும்பு அளவு மற்றும் உடல்நலத் தகுதியின் அடிப்படையிலேயே இம்பிளான்ட் பரிசீலிக்கப்படும்.'
            : 'Natural tooth preservation is evaluated first; implants are considered only after reviewing individual bone volume and medical suitability.'}
        </p>
      </div>
    </div>
  );
}
