'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Expand, Minimize2, Eye } from 'lucide-react';
import {
  ImplantDiagramSvg,
  type ImplantPartId,
} from '@/components/medical/ImplantDiagramSvg';
import {
  useWebGLSupport,
  WebGLErrorBoundary,
} from '@/components/three/webgl-utils';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';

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
    readonly title: string;
    readonly role: string;
    readonly explanation: string;
  }
> = {
  crown: {
    title: 'Prosthetic Crown',
    role: 'Visible Chewing & Aesthetic Tooth Surface',
    explanation:
      'Custom-crafted ceramic or layered restoration shaped to harmonize with neighboring teeth and balanced bite contacts.',
  },
  abutment: {
    title: 'Connecting Abutment',
    role: 'Precision Collar Through the Gumline',
    explanation:
      'Connects the underlying implant fixture securely to the prosthetic crown while supporting a clean soft-tissue seal.',
  },
  fixture: {
    title: 'Implant Fixture',
    role: 'Biocompatible Root Replacement in Bone',
    explanation:
      'A threaded cylindrical post placed carefully into the jawbone to anchor the restoration once bone healing has stabilized.',
  },
};

export function ImplantExplorer() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [selectedPart, setSelectedPart] = useState<ImplantPartId>('fixture');
  const [exploded, setExploded] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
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

  const show3D = viewMode === '3d' && webglAvailable && !prefersReducedMotion && nearViewport;
  const active = partInfo[selectedPart];

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
    >
      <div className="lg:col-span-7 flex flex-col border border-[var(--hairline-dark)] rounded-[4px] bg-[#102523] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--hairline-dark)]">
          <button
            type="button"
            onClick={() => setExploded((v) => !v)}
            aria-pressed={exploded}
            className={`min-h-[44px] px-4 py-2 inline-flex items-center gap-2 text-xs sm:text-sm font-medium rounded-[4px] border transition-colors cursor-pointer ${
              exploded
                ? 'bg-[#B49A70] text-[#102523] border-[#B49A70]'
                : 'bg-[#173532] text-[#F5F3ED] border-[var(--hairline-dark)]'
            }`}
          >
            {exploded ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Expand className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{exploded ? 'Assemble Components' : 'Explode View'}</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode((m) => (m === '3d' ? '2d' : '3d'))}
            className="min-h-[44px] px-3.5 py-2 inline-flex items-center gap-2 text-xs sm:text-sm font-medium rounded-[4px] border border-[var(--hairline-dark)] bg-[#173532] text-[#C9D8D3] hover:text-white cursor-pointer"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>{viewMode === '3d' && webglAvailable ? '2D Schematic' : '3D Explorer'}</span>
          </button>
        </div>

        <div className="relative flex-1 min-h-[360px] flex items-center justify-center p-4">
          {show3D ? (
            <>
              <WebGLErrorBoundary
                fallback={
                  <ImplantDiagramSvg
                    selectedPart={selectedPart}
                    onSelectPart={setSelectedPart}
                    exploded={exploded}
                  />
                }
              >
                <LazyImplantCanvas
                  selectedPart={selectedPart}
                  onSelectPart={setSelectedPart}
                  exploded={exploded}
                  onContextLost={() => setViewMode('2d')}
                />
              </WebGLErrorBoundary>

              <div
                aria-label="Quick 3D implant component focus"
                className="absolute bottom-3 left-3 right-3 flex flex-wrap justify-center gap-1.5 pointer-events-none"
              >
                {(['crown', 'abutment', 'fixture'] as ImplantPartId[]).map((id) => {
                  const activeSpot = selectedPart === id;
                  const label =
                    id === 'crown' ? 'Crown' : id === 'abutment' ? 'Abutment' : 'Fixture';
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedPart(id)}
                      className={`pointer-events-auto px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        activeSpot
                          ? 'bg-[#B49A70] text-[#102523] border-white'
                          : 'bg-[#102523]/85 text-[#F5F3ED] border-[#C9D8D3]/45 hover:bg-[#123D3A]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <ImplantDiagramSvg
              selectedPart={selectedPart}
              onSelectPart={setSelectedPart}
              exploded={exploded}
            />
          )}
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col justify-between bg-[#15312E] border border-[var(--hairline-dark)] rounded-[4px] p-6 md:p-8 text-[#F5F3ED]">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[#B49A70] font-semibold">
            Three-Component Architecture
          </p>
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Implant components">
            {(['crown', 'abutment', 'fixture'] as ImplantPartId[]).map((id) => {
              const selected = selectedPart === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedPart(id)}
                  className={`min-h-[44px] px-4 py-2 rounded-[4px] border text-sm font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#F5F3ED] text-[#102523] border-[#F5F3ED]'
                      : 'bg-[#102523]/70 text-[#C9D8D3] border-[var(--hairline-dark)] hover:bg-[#123D3A]'
                  }`}
                >
                  {partInfo[id].title.split(' ')[1] || partInfo[id].title}
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-[var(--hairline-dark)]" role="tabpanel">
            <p className="text-xs uppercase tracking-wider text-[#B49A70]">{active.role}</p>
            <h3 className="mt-1 font-serif text-3xl text-white font-medium">{active.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-[#F5F3ED]/92">{active.explanation}</p>
          </div>
        </div>

        <p className="mt-6 pt-4 border-t border-[var(--hairline-dark)] text-xs text-[#C9D8D3]/80">
          Natural tooth preservation is evaluated first; implants are considered only after reviewing individual bone volume and medical suitability.
        </p>
      </div>
    </div>
  );
}
