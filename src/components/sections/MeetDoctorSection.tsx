import React from 'react';
import Link from 'next/link';
import { EditorialReveal } from '@/components/motion/MotionPrimitives';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';
import { LocalizedText } from '@/components/ui/LocalizedCopy';

interface MeetDoctorSectionProps {
  readonly philosophyStatement: string;
  readonly portraitSrc: string | null;
}

export function MeetDoctorSection({
  philosophyStatement,
  portraitSrc,
}: MeetDoctorSectionProps) {
  return (
    <section
      aria-labelledby="meet-doctor-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#F5F3ED]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky left framing column */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
              <LocalizedText k="meetDoctorEyebrow" />
            </p>
            <h2
              id="meet-doctor-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.12] text-[#123D3A]"
            >
              <LocalizedText k="meetDoctorHeadline" />
            </h2>

            {portraitSrc ? (
              <div className="aspect-[16/11] overflow-hidden rounded-[4px] border border-[var(--hairline-light-strong)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={portraitSrc}
                  alt="Dr. Vishnu consulting in Coimbatore"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <AuthenticAssetPlaceholder
                title="Clinical Consultation"
                caption="Candid clinical portrait awaiting real clinic photography."
                referenceCode="EDITORIAL PLATE"
                aspectClass="aspect-[16/11]"
              />
            )}
          </div>

          {/* Right editorial narrative */}
          <div className="lg:col-span-7 space-y-6">
            <EditorialReveal className="space-y-5 text-[17px] leading-relaxed text-[#202523] prose-measure">
              <p>
                <LocalizedText k="meetDoctorBody1" />
              </p>
              <p>
                <LocalizedText k="meetDoctorBody2" />
              </p>
              <p>
                <LocalizedText k="meetDoctorBody3" />
              </p>
            </EditorialReveal>

            <blockquote className="my-8 border-l-2 border-[#B49A70] pl-6 py-2">
              <p className="font-serif text-2xl md:text-3xl italic text-[#123D3A]">
                &ldquo;{philosophyStatement}&rdquo;
              </p>
              <footer className="mt-2 text-xs uppercase tracking-[0.12em] text-[#4E5955]">
                Proposed practice philosophy inspired by Dr. Vishnu’s clinical biography
              </footer>
            </blockquote>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors"
              >
                <LocalizedText k="meetDoctorCta" />
              </Link>
              <Link
                href="/journey"
                className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center rounded-[4px] border border-[var(--hairline-light-strong)] text-[#123D3A] text-sm font-semibold hover:bg-[#ECE8DD] transition-colors"
              >
                <LocalizedText k="meetDoctorJourneyCta" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
