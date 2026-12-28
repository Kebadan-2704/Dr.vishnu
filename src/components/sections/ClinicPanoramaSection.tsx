'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Dialog } from 'radix-ui';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  ALL_CLINIC_PLATES,
  type ClinicPhotoPlate,
} from '@/content/media/clinic-gallery';
import { MaskedFrameReveal } from '@/components/motion/MotionPrimitives';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { GoldFiligreeRule, OrnatePhotoFrame } from '@/components/ui/OrnateDecor';
import { SapphireGoldBackdrop } from '@/components/three/SapphireGoldBackdrop';
import { useLocale } from '@/hooks/use-locale';

// Remaining 4 unique portraits (#2, #5, #6, #8) not displayed in Hero, Meet Dr. Vishnu, or Bellie Clinic
// so all 10 authentic photos appear once each across the Homepage without repetition.
const PANORAMA_IDS = new Set([
  'dr-vishnu-loupes',
  'dr-vishnu-focused',
  'dr-vishnu-examination',
  'operatory-teamwork',
]);

export function ClinicPanoramaSection() {
  const { locale } = useLocale();
  const featuredPlates = ALL_CLINIC_PLATES.filter((p) => PANORAMA_IDS.has(p.id));
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeLightbox: ClinicPhotoPlate | null =
    lightboxIndex !== null ? ALL_CLINIC_PLATES[lightboxIndex] ?? null : null;

  const openPlate = (plate: ClinicPhotoPlate) => {
    setLightboxIndex(plate.index - 1);
  };

  const stepLightbox = (dir: -1 | 1) => {
    if (lightboxIndex === null) return;
    const total = ALL_CLINIC_PLATES.length;
    setLightboxIndex((lightboxIndex + dir + total) % total);
  };

  return (
    <section
      aria-labelledby="clinic-panorama-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-white"
    >
      <div className="editorial-container space-y-10">
        <GoldFiligreeRule
          label={locale === 'ta' ? 'கிளினிக் புகைப்படக் காட்சியகம் · 10 படங்கள்' : 'ATELIER ARCHIVE · 10 PLATES'}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
              {locale === 'ta'
                ? 'கிளினிக்கின் அன்றாட மருத்துவச் சேவை'
                : 'Daily Practice & Hospital Spaces'}
            </p>
            <KineticHeading
              as="h2"
              id="clinic-panorama-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.06] text-[#0D1E33]"
            >
              {locale === 'ta'
                ? 'ஒவ்வொரு சிகிச்சையிலும் அமைதியும் துல்லியமும்.'
                : 'Quiet craft across every operatory & chair.'}
            </KineticHeading>
          </div>
          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
            <Link
              href="/gallery"
              prefetch={false}
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center gap-2 rounded-[3px] border border-[#B89352]/50 shadow-[inset_0_1px_0_rgba(232,204,150,0.22)] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors"
            >
              <span>
                {locale === 'ta'
                  ? '10 புகைப்படங்களையும் காண்க'
                  : 'Explore all 10 plates'}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 4-Column Symmetrical Exhibition Spread */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPlates.map((item) => (
            <MaskedFrameReveal key={item.id}>
              <figure data-cursor="Inspect" className="space-y-3">
                <OrnatePhotoFrame>
                  <button
                    type="button"
                    onClick={() => openPlate(item)}
                    className="block w-full text-left cursor-pointer"
                  >
                    <div className="atelier-plate aspect-[2/3] w-full">
                      <Image
                        src={item.src}
                        alt={`${item.alt} — open enlarged preview`}
                        fill
                        loading="eager"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 46vw, 23vw"
                        className={`object-cover ${item.objectPosition ?? 'object-top'} transition-transform duration-700 group-hover:scale-[1.03]`}
                      />
                    </div>
                  </button>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 bottom-4 inline-flex items-center gap-1 rounded-[2px] border border-[#B89352]/50 bg-[#081423]/90 px-2.5 py-0.5 font-mono text-[10px] text-[#E8CC96]"
                  >
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>{item.code}</span>
                  </span>
                </OrnatePhotoFrame>
                <figcaption className="pt-0.5 space-y-1">
                  <h3 className="font-serif text-lg text-[#0D1E33] font-medium leading-snug">
                    {item.title[locale]}
                  </h3>
                  <p className="text-xs text-[#4B5866] leading-relaxed">
                    {item.caption[locale]}
                  </p>
                </figcaption>
              </figure>
            </MaskedFrameReveal>
          ))}
        </div>

        <GoldFiligreeRule />
      </div>

      {/* Fullscreen Sapphire + Flowing Gold Interactive Plate Lightbox */}
      <Dialog.Root
        open={activeLightbox !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIndex(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#081423]/85 backdrop-blur-md" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-4 sm:inset-8 md:inset-12 z-50 mx-auto max-w-5xl rounded-[2px] border border-[#B89352]/60 bg-[#081423] text-[#F8F8F6] overflow-hidden flex flex-col focus:outline-none shadow-2xl"
          >
            <SapphireGoldBackdrop mode="svg" tone="abyss" />
            {activeLightbox && (
              <div className="relative z-10 flex flex-col h-full p-4 sm:p-6 md:p-8 gap-4">
                <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline-dark)] pb-3">
                  <div>
                    <MonoTelemetry className="text-[#E8CC96]">
                      {activeLightbox.code} · {activeLightbox.index} / {ALL_CLINIC_PLATES.length}
                    </MonoTelemetry>
                    <Dialog.Title className="font-serif text-xl sm:text-2xl text-white font-medium mt-0.5">
                      {activeLightbox.title[locale]}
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
                      activeLightbox.orientation === 'portrait'
                        ? 'aspect-[2/3]'
                        : 'w-full max-w-3xl aspect-[3/2]'
                    }`}
                  >
                    <Image
                      src={activeLightbox.src}
                      alt={activeLightbox.alt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 800px"
                      className={`object-cover ${activeLightbox.objectPosition ?? 'object-center'} rounded-[2px] border border-[#B89352]/40`}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline-dark)] pt-3">
                  <p className="text-xs sm:text-sm text-[#CBD5E1] max-w-xl">
                    {activeLightbox.caption[locale]}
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
