'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Dialog } from 'radix-ui';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  ALL_CLINIC_PLATES,
  type ClinicPhotoPlate,
} from '@/content/media/clinic-gallery';
import { MaskedFrameReveal } from '@/components/motion/MotionPrimitives';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { GoldFiligreeRule, OrnatePhotoFrame } from '@/components/ui/OrnateDecor';
import { SapphireGoldBackdrop } from '@/components/three/SapphireGoldBackdrop';
import { useLocale } from '@/hooks/use-locale';

type GalleryFilter = 'all' | 'doctor' | 'clinical-team' | 'clinic-space';

const FILTERS: readonly {
  readonly id: GalleryFilter;
  readonly en: string;
  readonly ta: string;
}[] = [
  { id: 'all', en: 'All 10 Plates', ta: 'அனைத்தும் (10)' },
  { id: 'doctor', en: 'Dr. Vishnu in Practice', ta: 'மருத்துவர் விஷ்ணு' },
  { id: 'clinical-team', en: 'Four-Handed Care', ta: 'மருத்துவக் குழு' },
  { id: 'clinic-space', en: 'Suites & Reception', ta: 'கிளினிக் அறைகள்' },
] as const;

export function GalleryContent() {
  const { locale, dict } = useLocale();
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visiblePlates = useMemo(
    () =>
      filter === 'all'
        ? ALL_CLINIC_PLATES
        : ALL_CLINIC_PLATES.filter((item) => item.category === filter),
    [filter]
  );

  const portraitShots = visiblePlates.filter((i) => i.orientation === 'portrait');
  const landscapeShots = visiblePlates.filter((i) => i.orientation === 'landscape');

  const activePlate: ClinicPhotoPlate | null =
    lightboxIdx !== null ? ALL_CLINIC_PLATES[lightboxIdx] ?? null : null;

  const stepLightbox = (dir: -1 | 1) => {
    if (lightboxIdx === null) return;
    const total = ALL_CLINIC_PLATES.length;
    setLightboxIdx((lightboxIdx + dir + total) % total);
  };

  return (
    <section className="editorial-section">
      <div className="editorial-container space-y-12">
        {/* Category Filter Ledger Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--hairline-light-strong)] py-4">
          <div
            role="group"
            aria-label={locale === 'ta' ? 'புகைப்படப் பிரிவு' : 'Gallery categories'}
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-[3px] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#B89352]/60 bg-[#0D1E33] text-white'
                      : 'border-[var(--hairline-light-strong)] bg-white text-[#0D1E33] hover:border-[#0D1E33]'
                  }`}
                >
                  {locale === 'ta' ? tab.ta : tab.en}
                </button>
              );
            })}
          </div>
          <MonoTelemetry className="text-[#7A5B28]">
            {locale === 'ta'
              ? `${visiblePlates.length} / 10 படங்கள்`
              : `DISPLAYING ${visiblePlates.length} / 10 PLATES`}
          </MonoTelemetry>
        </div>

        {/* Portrait Exhibition Plates Grid */}
        {portraitShots.length > 0 && (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              portraitShots.length === 8 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-x-8 gap-y-12`}
          >
            {portraitShots.map((item) => (
              <MaskedFrameReveal key={item.id}>
                <figure data-cursor="Inspect" className="space-y-3.5">
                  <OrnatePhotoFrame>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(item.index - 1)}
                      className="block w-full text-left cursor-pointer"
                    >
                      <div className="atelier-plate aspect-[2/3] w-full">
                        <Image
                          src={item.src}
                          alt={`${item.alt} — open enlarged preview`}
                          fill
                          loading="eager"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={`object-cover ${item.objectPosition ?? 'object-top'} transition-transform duration-700 group-hover:scale-[1.03]`}
                        />
                      </div>
                    </button>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-[2px] border border-[#E8CC96]/50 bg-[#081423]/90 px-2 py-1 font-mono text-[10px] text-[#E8CC96]"
                    >
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      <span>{item.code}</span>
                    </span>
                  </OrnatePhotoFrame>
                  <figcaption className="border-t border-[var(--hairline-light-strong)] pt-3 space-y-1">
                    <MonoTelemetry className="text-[#7A5B28]">
                      {item.code}
                    </MonoTelemetry>
                    <h2 className="font-serif text-xl sm:text-2xl text-[#0D1E33] font-medium">
                      {item.title[locale]}
                    </h2>
                    <p className="text-sm text-[#4B5866] leading-relaxed">
                      {item.caption[locale]}
                    </p>
                  </figcaption>
                </figure>
              </MaskedFrameReveal>
            ))}
          </div>
        )}

        {portraitShots.length > 0 && landscapeShots.length > 0 && (
          <GoldFiligreeRule
            label={locale === 'ta' ? 'சிகிச்சை அறை காட்சிகள்' : 'WIDE OPERATORY SUITES'}
          />
        )}

        {/* Wide 3:2 Landscape Exhibition Spread */}
        {landscapeShots.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {landscapeShots.map((item) => (
              <MaskedFrameReveal key={item.id}>
                <figure data-cursor="Inspect" className="space-y-3.5">
                  <OrnatePhotoFrame>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(item.index - 1)}
                      className="block w-full text-left cursor-pointer"
                    >
                      <div className="atelier-plate aspect-[3/2] w-full">
                        <Image
                          src={item.src}
                          alt={`${item.alt} — open enlarged preview`}
                          fill
                          loading="eager"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={`object-cover ${item.objectPosition ?? 'object-center'} transition-transform duration-700 group-hover:scale-[1.03]`}
                        />
                      </div>
                    </button>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-[2px] border border-[#E8CC96]/50 bg-[#081423]/90 px-2 py-1 font-mono text-[10px] text-[#E8CC96]"
                    >
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      <span>{item.code}</span>
                    </span>
                  </OrnatePhotoFrame>
                  <figcaption className="border-t border-[var(--hairline-light-strong)] pt-3 space-y-1">
                    <MonoTelemetry className="text-[#7A5B28]">
                      {item.code}
                    </MonoTelemetry>
                    <h2 className="font-serif text-xl sm:text-2xl text-[#0D1E33] font-medium">
                      {item.title[locale]}
                    </h2>
                    <p className="text-sm text-[#4B5866] leading-relaxed">
                      {item.caption[locale]}
                    </p>
                  </figcaption>
                </figure>
              </MaskedFrameReveal>
            ))}
          </div>
        )}

        <div className="pt-4 border-t border-[var(--hairline-light-strong)] flex flex-wrap items-center gap-4">
          <Link
            href="/appointment"
            prefetch={false}
            className="min-h-[46px] px-6 py-2.5 inline-flex items-center gap-2 rounded-[3px] border border-[#B89352]/45 shadow-[inset_0_1px_0_rgba(232,204,150,0.22)] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors"
          >
            <span>{dict.contactAppointmentCta}</span>
            <ArrowUpRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            prefetch={false}
            className="editorial-link min-h-[44px] px-2 text-sm font-semibold text-[#0D1E33]"
          >
            {locale === 'ta'
              ? 'கிளினிக் முகவரி & வழிகாட்டி'
              : 'Clinic address & directions'}
          </Link>
        </div>
      </div>

      {/* Sapphire + Flowing Gold Lightbox Viewer */}
      <Dialog.Root
        open={activePlate !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIdx(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#081423]/85 backdrop-blur-md" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-4 sm:inset-8 md:inset-12 z-50 mx-auto max-w-5xl rounded-[2px] border border-[#B89352]/60 bg-[#081423] text-[#F8F8F6] overflow-hidden flex flex-col focus:outline-none shadow-2xl"
          >
            <SapphireGoldBackdrop mode="svg" tone="abyss" />
            {activePlate && (
              <div className="relative z-10 flex flex-col h-full p-4 sm:p-6 md:p-8 gap-4">
                <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline-dark)] pb-3">
                  <div>
                    <MonoTelemetry className="text-[#E8CC96]">
                      {activePlate.code} · {activePlate.index} / {ALL_CLINIC_PLATES.length}
                    </MonoTelemetry>
                    <Dialog.Title className="font-serif text-xl sm:text-2xl text-white font-medium mt-0.5">
                      {activePlate.title[locale]}
                    </Dialog.Title>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close photograph viewer"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#B89352]/50 bg-[#0F233A] text-white hover:border-[#E8CC96] cursor-pointer"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="relative flex-1 min-h-0 flex items-center justify-center">
                  <div
                    className={`relative h-full max-h-[60vh] ${
                      activePlate.orientation === 'portrait'
                        ? 'aspect-[2/3]'
                        : 'w-full max-w-3xl aspect-[3/2]'
                    }`}
                  >
                    <Image
                      src={activePlate.src}
                      alt={activePlate.alt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 800px"
                      className={`object-cover ${activePlate.objectPosition ?? 'object-center'} rounded-[2px] border border-[#B89352]/40`}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline-dark)] pt-3">
                  <p className="text-xs sm:text-sm text-[#CBD5E1] max-w-xl">
                    {activePlate.caption[locale]}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Previous photograph"
                      className="min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-[3px] border border-[#B89352]/50 bg-[#0F233A] text-sm font-medium text-white hover:border-[#E8CC96] cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
                      <span>{locale === 'ta' ? 'முந்தைய' : 'Prev'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label="Next photograph"
                      className="min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-[3px] border border-[#B89352]/50 bg-[#0F233A] text-sm font-medium text-white hover:border-[#E8CC96] cursor-pointer"
                    >
                      <span>{locale === 'ta' ? 'அடுத்தது' : 'Next'}</span>
                      <ArrowRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
