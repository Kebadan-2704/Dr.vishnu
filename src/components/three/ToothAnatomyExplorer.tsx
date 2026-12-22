'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Eye, Layers, RotateCcw, RotateCw } from 'lucide-react';
import {
  ToothCrossSectionSvg,
  type ToothLayerId,
} from '@/components/medical/ToothCrossSectionSvg';
import {
  useWebGLSupport,
  WebGLErrorBoundary,
} from '@/components/three/webgl-utils';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';

const LazyToothAnatomyCanvas = dynamic(
  () =>
    import('@/components/three/ToothAnatomyCanvas').then(
      (mod) => mod.ToothAnatomyCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[380px] items-center justify-center bg-[#102523] text-sm text-[#C9D8D3]">
        Loading interactive anatomical view…
      </div>
    ),
  }
);

const layerInfo: Record<
  ToothLayerId,
  {
    readonly name: string;
    readonly subtitle: string;
    readonly description: string;
    readonly clinicalRelevance: string;
  }
> = {
  enamel: {
    name: 'Enamel',
    subtitle: 'Protective Mineral Shell',
    description:
      'The hardest mineralized tissue in the human body, forming a translucent protective exterior over the chewing crown of the tooth.',
    clinicalRelevance:
      'Preserving intact natural enamel shields deeper layers from temperature sensitivity, bacterial penetration, and chewing wear.',
  },
  dentin: {
    name: 'Dentin',
    subtitle: 'Supportive Elastic Foundation',
    description:
      'A dense, resilient pale-ivory layer beneath enamel composed of microscopic tubules that cushion biting forces and transmit sensory cues.',
    clinicalRelevance:
      'Once decay breaches enamel into softer dentin, conservative restorations aim to remove compromised tissue while preserving sound walls.',
  },
  pulp: {
    name: 'Dental Pulp',
    subtitle: 'Internal Neurovascular Core',
    description:
      'The soft living tissue inside the central chamber and narrow root canals housing nerves and blood vessels.',
    clinicalRelevance:
      'Deep decay or cracks reaching the pulp may cause lingering sensitivity or inflammation, evaluated clinically for root canal therapy.',
  },
  roots: {
    name: 'Root Canals & Cementum',
    subtitle: 'Jawbone Anchoring System',
    description:
      'Tapered root extensions anchored into the jawbone socket via the periodontal ligament—acting as natural shock absorbers during chewing.',
    clinicalRelevance:
      'Careful endodontic shaping and sealing retain natural roots cleanly so the tooth continues supporting balanced bite mechanics.',
  },
};

export function ToothAnatomyExplorer() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [selectedLayer, setSelectedLayer] = useState<ToothLayerId>('pulp');
  const [crossSection, setCrossSection] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [rotationDelta, setRotationDelta] = useState<number>(0);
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
      <div className="lg:col-span-7 flex flex-col border border-[var(--hairline-dark)] rounded-[4px] bg-[#102523] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--hairline-dark)]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCrossSection((prev) => !prev)}
              aria-pressed={crossSection}
              className={`min-h-[44px] px-3.5 py-2 inline-flex items-center gap-2 text-xs sm:text-sm font-medium rounded-[4px] border transition-colors cursor-pointer ${
                crossSection
                  ? 'bg-[#B49A70] text-[#102523] border-[#B49A70]'
                  : 'bg-[#173532] text-[#F5F3ED] border-[var(--hairline-dark)] hover:bg-[#123D3A]'
              }`}
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>{crossSection ? 'Cross-Section: On' : 'Cross-Section: Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode((m) => (m === '3d' ? '2d' : '3d'))}
              className="min-h-[44px] px-3.5 py-2 inline-flex items-center gap-2 text-xs sm:text-sm font-medium rounded-[4px] border border-[var(--hairline-dark)] bg-[#173532] text-[#C9D8D3] hover:text-white cursor-pointer"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>{viewMode === '3d' && webglAvailable ? '2D Diagram Mode' : '3D Explorer Mode'}</span>
            </button>
          </div>

          {showInteractive3D && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Rotate tooth model left"
                onClick={() => setRotationDelta((r) => r - Math.PI / 6)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[4px] border border-[var(--hairline-dark)] text-[#C9D8D3] hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Rotate tooth model right"
                onClick={() => setRotationDelta((r) => r + Math.PI / 6)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[4px] border border-[var(--hairline-dark)] text-[#C9D8D3] hover:text-white cursor-pointer"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setRotationDelta(0);
                  setResetSignal((s) => s + 1);
                }}
                className="min-h-[44px] px-3 text-xs font-medium rounded-[4px] border border-[var(--hairline-dark)] text-[#C9D8D3] hover:text-white cursor-pointer"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        <div className="relative flex-1 min-h-[380px] sm:min-h-[430px] flex items-center justify-center p-4">
          {showInteractive3D ? (
            <>
              <WebGLErrorBoundary
                fallback={
                  <ToothCrossSectionSvg
                    selectedLayer={selectedLayer}
                    onSelectLayer={setSelectedLayer}
                    crossSection={crossSection}
                  />
                }
              >
                <LazyToothAnatomyCanvas
                  selectedLayer={selectedLayer}
                  onSelectLayer={setSelectedLayer}
                  crossSection={crossSection}
                  rotationDelta={rotationDelta}
                  resetSignal={resetSignal}
                  onContextLost={() => setViewMode('2d')}
                />
              </WebGLErrorBoundary>

              {/* Non-overlapping DOM anatomical selector bar (replaces portal Html pills) */}
              <div
                aria-label="Quick 3D anatomy layer focus"
                className="absolute bottom-3 left-3 right-3 flex flex-wrap justify-center gap-1.5 pointer-events-none"
              >
                {(Object.keys(layerInfo) as ToothLayerId[]).map((id) => {
                  const activeSpot = selectedLayer === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedLayer(id)}
                      className={`pointer-events-auto px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        activeSpot
                          ? 'bg-[#B49A70] text-[#102523] border-white'
                          : 'bg-[#102523]/85 text-[#F5F3ED] border-[#C9D8D3]/45 hover:bg-[#123D3A]'
                      }`}
                    >
                      {id === 'pulp' ? 'Pulp' : id === 'roots' ? 'Roots' : layerInfo[id].name}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="w-full py-2">
              <ToothCrossSectionSvg
                selectedLayer={selectedLayer}
                onSelectLayer={setSelectedLayer}
                crossSection={crossSection}
              />
            </div>
          )}
        </div>

        <div className="px-4 py-3 border-t border-[var(--hairline-dark)] flex flex-wrap items-center justify-between gap-2 text-xs text-[#C9D8D3]/85">
          <span>
            {showInteractive3D
              ? 'Drag to orbit · Scroll to zoom within bounds · Click any hotspot or layer button'
              : 'Accessible 2D anatomical diagram · Select any layer below to inspect details'}
          </span>
          <span className="text-[#B49A70]">
            Educational schematic — pending medical review prior to final release
          </span>
        </div>
      </div>

      {/* Right: Accessible Layer Selector & Educational Information Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between bg-[#15312E] border border-[var(--hairline-dark)] rounded-[4px] p-6 md:p-8 text-[#F5F3ED]">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[#B49A70] font-semibold">
            Anatomical Structure Guide
          </p>
          <div
            role="tablist"
            aria-label="Tooth anatomy layers"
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
                  className={`min-h-[46px] px-4 py-2 text-left rounded-[4px] border text-sm font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F5F3ED] text-[#102523] border-[#F5F3ED]'
                      : 'bg-[#102523]/70 text-[#C9D8D3] border-[var(--hairline-dark)] hover:bg-[#123D3A] hover:text-white'
                  }`}
                >
                  {layerInfo[id].name}
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-[var(--hairline-dark)]" role="tabpanel">
            <p className="text-xs uppercase tracking-wider text-[#B49A70] font-medium">
              {active.subtitle}
            </p>
            <h3 className="mt-1 font-serif text-3xl text-white font-medium">
              {active.name}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#F5F3ED]/92">
              {active.description}
            </p>
            <div className="mt-5 p-4 rounded-[4px] bg-[#102523]/80 border border-[var(--hairline-dark)]">
              <p className="text-xs uppercase tracking-wider text-[#B49A70] font-semibold">
                Why it matters clinically
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#C9D8D3]">
                {active.clinicalRelevance}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 pt-4 border-t border-[var(--hairline-dark)] text-xs text-[#C9D8D3]/80">
          This interactive tooth explorer supports patient learning only and never substitutes for a clinical examination or diagnostic radiograph.
        </p>
      </div>
    </div>
  );
}
