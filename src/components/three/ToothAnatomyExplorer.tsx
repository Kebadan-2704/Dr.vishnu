'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Eye, Layers, RotateCcw, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';
import {
  ToothCrossSectionSvg,
  type ToothLayerId,
} from '@/components/medical/ToothCrossSectionSvg';
import {
  useWebGLSupport,
  WebGLErrorBoundary,
} from '@/components/three/webgl-utils';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';
import { useLocale } from '@/hooks/use-locale';

const LazyToothAnatomyCanvas = dynamic(
  () =>
    import('@/components/three/ToothAnatomyCanvas').then(
      (mod) => mod.ToothAnatomyCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[360px] items-center justify-center bg-[#102523] text-sm text-[#C9D8D3]">
        Loading interactive anatomical view…
      </div>
    ),
  }
);

const layerInfo: Record<
  ToothLayerId,
  {
    readonly name: { readonly en: string; readonly ta: string };
    readonly subtitle: { readonly en: string; readonly ta: string };
    readonly description: { readonly en: string; readonly ta: string };
    readonly clinicalRelevance: { readonly en: string; readonly ta: string };
  }
> = {
  enamel: {
    name: { en: 'Enamel', ta: 'பல் எனாமல்' },
    subtitle: {
      en: 'Protective Mineral Shell',
      ta: 'பாதுகாப்பு வெளிப்புற அடுக்கு',
    },
    description: {
      en: 'The hardest mineralized tissue in the human body, forming a translucent protective exterior over the chewing crown of the tooth.',
      ta: 'மனித உடலின் மிகவும் கடினமான திசுவான இது, பல்லின் மேற்பகுதிக்கு உறுதியான பாதுகாப்புக் கவசமாகச் செயல்படுகிறது.',
    },
    clinicalRelevance: {
      en: 'Preserving intact natural enamel shields deeper layers from temperature sensitivity, bacterial penetration, and chewing wear.',
      ta: 'இயற்கை எனாமலைப் பாதுகாப்பது வெப்பக் கூச்சம் மற்றும் கிருமித் தொற்று உட்புறம் பரவாமல் தடுக்கிறது.',
    },
  },
  dentin: {
    name: { en: 'Dentin', ta: 'டென்டின்' },
    subtitle: {
      en: 'Supportive Elastic Foundation',
      ta: 'ஆதார நடு அடுக்கு',
    },
    description: {
      en: 'A dense, resilient pale-ivory layer beneath enamel composed of microscopic tubules that cushion biting forces and transmit sensory cues.',
      ta: 'எனாமலுக்குக் கீழே அமைந்துள்ள நெகிழ்வுத்தன்மை கொண்ட அடுக்கு; இது மெல்லும் அழுத்தத்தைத் தாங்கி உணர்வுகளைப் பரிமாறுகிறது.',
    },
    clinicalRelevance: {
      en: 'Once decay breaches enamel into softer dentin, conservative restorations aim to remove compromised tissue while preserving sound walls.',
      ta: 'சொத்தை டென்டின் வரை செல்லும்போது, ஆரோக்கியமான சுவர்களைப் பாதுகாத்துச் சேதமான பகுதியை மட்டும் சீரமைப்பது முக்கியம்.',
    },
  },
  pulp: {
    name: { en: 'Dental Pulp', ta: 'பல் நரம்பு அறை (பல்ப்)' },
    subtitle: {
      en: 'Internal Neurovascular Core',
      ta: 'உட்புற நரம்பு மற்றும் இரத்த நாளப் பகுதி',
    },
    description: {
      en: 'The soft living tissue inside the central chamber and narrow root canals housing nerves and blood vessels.',
      ta: 'பல்லின் மைய அறையிலும் நுண்ணிய வேர் குழாய்களிலும் உள்ள நரம்புகள் மற்றும் இரத்த நாளங்களைக் கொண்ட மென்மையான உயிர் திசு.',
    },
    clinicalRelevance: {
      en: 'Deep decay or cracks reaching the pulp may cause lingering sensitivity or inflammation, evaluated clinically for root canal therapy.',
      ta: 'ஆழமான சொத்தை அல்லது விரிசல் பல்ப்பை அடையும்போது வலி ஏற்படலாம்; அந்நிலையில் வேர் சிகிச்சை மதிப்பீடு செய்யப்படும்.',
    },
  },
  roots: {
    name: { en: 'Root Canals & Cementum', ta: 'வேர் & சிமென்டம்' },
    subtitle: {
      en: 'Jawbone Anchoring System',
      ta: 'தாடை எலும்புப் பிடிப்பு அமைப்பு',
    },
    description: {
      en: 'Tapered root extensions anchored into the jawbone socket via the periodontal ligament—acting as natural shock absorbers during chewing.',
      ta: 'தாடை எலும்புக்குள் இயற்கை அதிர்வு தாங்கிகள் மூலம் உறுதியாகப் பொருந்தியிருக்கும் வேர் அமைப்புகள்.',
    },
    clinicalRelevance: {
      en: 'Careful endodontic shaping and sealing retain natural roots cleanly so the tooth continues supporting balanced bite mechanics.',
      ta: 'வேர் குழாய்களைத் துல்லியமாகச் சுத்திகரித்து அடைப்பதன் மூலம் இயற்கை வேர்களை வாழ்நாள் முழுவதும் பாதுகாக்கலாம்.',
    },
  },
};

export function ToothAnatomyExplorer() {
  const { locale } = useLocale();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [selectedLayer, setSelectedLayer] = useState<ToothLayerId>('pulp');
  const [crossSection, setCrossSection] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [rotationDelta, setRotationDelta] = useState<number>(0);
  const [zoomStep, setZoomStep] = useState<number>(0);
  const [resetSignal, setResetSignal] = useState<number>(0);
  const [nearViewport, setNearViewport] = useState<boolean>(false);
  const webglAvailable = useWebGLSupport();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const showInteractive3D =
    viewMode === '3d' && webglAvailable && !prefersReducedMotion && nearViewport;
  const active = layerInfo[selectedLayer];

  return (
    <div
      ref={sectionRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
    >
      {/* Left: Interactive 3D Canvas OR 2D Annotated SVG Fallback */}
      <div className="lg:col-span-7 flex flex-col border border-[var(--hairline-dark)] rounded-[2px] bg-[#102523] overflow-hidden">
        {/* Clean wrapping toolbar with explicit +/- zoom controls (never traps wheel scroll) */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 border-b border-[var(--hairline-dark)]">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setCrossSection((prev) => !prev)}
              aria-pressed={crossSection}
              className={`min-h-[42px] px-2.5 sm:px-3 py-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium rounded-[2px] border transition-colors cursor-pointer whitespace-nowrap ${
                crossSection
                  ? 'bg-[#B49A70] text-[#102523] border-[#B49A70]'
                  : 'bg-[#173532] text-[#F5F3ED] border-[var(--hairline-dark)] hover:bg-[#123D3A]'
              }`}
            >
              <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {locale === 'ta'
                  ? crossSection
                    ? 'குறுக்குவெட்டு: திறந்தது'
                    : 'குறுக்குவெட்டு: மூடியது'
                  : crossSection
                  ? 'Cross-Section: On'
                  : 'Cross-Section: Off'}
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
                    ? '2D வரைபட முறை'
                    : '2D Diagram Mode'
                  : locale === 'ta'
                  ? '3D ஆய்வு முறை'
                  : '3D Explorer Mode'}
              </span>
            </button>
          </div>

          {showInteractive3D && (
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                aria-label={locale === 'ta' ? 'மாதிரியைப் பெரிதாக்கவும்' : 'Zoom in tooth model'}
                onClick={() => setZoomStep((z) => Math.min(2, z + 1))}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-[2px] border border-[var(--hairline-dark)] text-[#C9D8D3] hover:text-white cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={locale === 'ta' ? 'மாதிரியைச் சிறிதாக்கவும்' : 'Zoom out tooth model'}
                onClick={() => setZoomStep((z) => Math.max(-2, z - 1))}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-[2px] border border-[var(--hairline-dark)] text-[#C9D8D3] hover:text-white cursor-pointer"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={locale === 'ta' ? 'மாதிரியை இடப்புறம் சுழற்றவும்' : 'Rotate tooth model left'}
                onClick={() => setRotationDelta((r) => r - Math.PI / 6)}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-[2px] border border-[var(--hairline-dark)] text-[#C9D8D3] hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={locale === 'ta' ? 'மாதிரியை வலப்புறம் சுழற்றவும்' : 'Rotate tooth model right'}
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
          data-cursor={showInteractive3D ? 'drag 3d' : 'inspect'}
          className="relative flex-1 min-h-[360px] sm:min-h-[420px] flex items-center justify-center p-4"
        >
          {showInteractive3D ? (
            <WebGLErrorBoundary
              fallback={
                <ToothCrossSectionSvg
                  selectedLayer={selectedLayer}
                  onSelectLayer={setSelectedLayer}
                  crossSection={crossSection}
                  locale={locale}
                />
              }
            >
              <LazyToothAnatomyCanvas
                selectedLayer={selectedLayer}
                onSelectLayer={setSelectedLayer}
                crossSection={crossSection}
                rotationDelta={rotationDelta}
                zoomStep={zoomStep}
                resetSignal={resetSignal}
                onContextLost={() => setViewMode('2d')}
              />
            </WebGLErrorBoundary>
          ) : (
            <div className="w-full py-2">
              <ToothCrossSectionSvg
                selectedLayer={selectedLayer}
                onSelectLayer={setSelectedLayer}
                crossSection={crossSection}
                locale={locale}
              />
            </div>
          )}
        </div>

        <div className="px-4 py-3 border-t border-[var(--hairline-dark)] flex flex-wrap items-center justify-between gap-2 text-xs text-[#C9D8D3]/85">
          <span>
            {showInteractive3D
              ? locale === 'ta'
                ? 'சுழற்ற இழுக்கவும் · +/- பொத்தான்களால் பெரிதாக்கவும் · பகுதியைத் தொடவும்'
                : 'Drag to orbit · Use +/- controls to zoom · Select any layer'
              : locale === 'ta'
              ? 'எளிய 2D உடற்கூறியல் வரைபடம் · எந்தப் பகுதியையும் தொட்டு அறியலாம்'
              : 'Accessible 2D anatomical diagram · Select any layer to inspect'}
          </span>
          <MonoTelemetry className="text-[#DECAA6]">
            {locale === 'ta' ? 'பல் உடற்கூறியல் மாதிரி' : 'EDUCATIONAL ANATOMICAL MODEL'}
          </MonoTelemetry>
        </div>
      </div>

      {/* Right: Accessible Layer Selector & Educational Information Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between bg-[#15312E] border border-[var(--hairline-dark)] rounded-[2px] p-6 md:p-8 text-[#F5F3ED]">
        <div>
          <MonoTelemetry className="text-[#DECAA6]">
            {locale === 'ta' ? 'பல்லின் உட்புற அமைப்பு' : 'ANATOMICAL STRUCTURE GUIDE'}
          </MonoTelemetry>
          <div
            role="tablist"
            aria-label={locale === 'ta' ? 'பல்லின் அடுக்குகள்' : 'Tooth anatomy layers'}
            className="mt-4 grid grid-cols-2 gap-2.5"
          >
            {(Object.keys(layerInfo) as ToothLayerId[]).map((id) => {
              const isSelected = selectedLayer === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedLayer(id)}
                  className={`min-h-[46px] px-3 py-2 text-left rounded-[2px] border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F5F3ED] text-[#102523] border-[#F5F3ED]'
                      : 'bg-[#102523]/70 text-[#C9D8D3] border-[var(--hairline-dark)] hover:bg-[#123D3A] hover:text-white'
                  }`}
                >
                  {layerInfo[id].name[locale]}
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-[var(--hairline-dark)]" role="tabpanel">
            <p className="text-xs uppercase tracking-wider text-[#DECAA6] font-medium">
              {active.subtitle[locale]}
            </p>
            <h3 className="mt-1 font-serif text-3xl text-white font-medium">
              {active.name[locale]}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#F5F3ED]/92">
              {active.description[locale]}
            </p>
            <div className="mt-5 p-4 rounded-[2px] bg-[#102523]/80 border border-[var(--hairline-dark)]">
              <p className="text-xs uppercase tracking-wider text-[#DECAA6] font-semibold">
                {locale === 'ta' ? 'மருத்துவ முக்கியத்துவம்' : 'Why it matters clinically'}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#C9D8D3]">
                {active.clinicalRelevance[locale]}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 pt-4 border-t border-[var(--hairline-dark)] text-xs text-[#C9D8D3]/80">
          {locale === 'ta'
            ? 'இந்த மாதிரி பொதுவான நோயாளர் புரிதலுக்கு மட்டுமே; நேரடி மருத்துவப் பரிசோதனைக்கு மாற்றாகாது.'
            : 'This interactive tooth explorer supports patient learning only and never substitutes for a clinical examination or diagnostic radiograph.'}
        </p>
      </div>
    </div>
  );
}
