'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { bellieDentalHistory } from '@/content/clinic/bellie-dental';
import { AuthenticAssetPlaceholder } from '@/components/ui/AuthenticAssetPlaceholder';
import { useLocale } from '@/hooks/use-locale';

export function BellieClinicSection() {
  const { dict } = useLocale();
  const zones = bellieDentalHistory.facilityZones;
  const [selectedId, setSelectedId] = useState(zones[0]!.id);
  const current = zones.find((z) => z.id === selectedId) ?? zones[0]!;

  return (
    <section
      aria-labelledby="clinic-showcase-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#F5F3ED]"
    >
      <div className="editorial-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[var(--hairline-light)] pb-8">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
              {dict.clinicEyebrow}
            </p>
            <h2
              id="clinic-showcase-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.12] text-[#123D3A]"
            >
              {dict.clinicHeadline}
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-2">
            <p className="text-base leading-relaxed text-[#202523]">
              {dict.clinicLead}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex flex-col gap-2" role="tablist" aria-label="Clinic areas">
              {zones.map((zone) => {
                const active = zone.id === current.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(zone.id)}
                    className={`min-h-[54px] px-5 py-3.5 text-left rounded-[4px] border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#123D3A] text-white border-[#123D3A]'
                        : 'bg-white text-[#123D3A] border-[var(--hairline-light)] hover:bg-[#ECE8DD]'
                    }`}
                  >
                    <span className="block font-serif text-xl font-medium">
                      {zone.title}
                    </span>
                    <span
                      className={`block text-xs mt-0.5 ${
                        active ? 'text-[#C9D8D3]' : 'text-[#4E5955]'
                      }`}
                    >
                      {zone.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/bellie-dental"
                className="min-h-[46px] px-5 py-2.5 inline-flex items-center justify-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D]"
              >
                Explore clinic history &amp; facilities
              </Link>
              <Link
                href="/gallery"
                className="min-h-[46px] px-5 py-2.5 inline-flex items-center justify-center rounded-[4px] border border-[var(--hairline-light-strong)] text-[#123D3A] text-sm font-semibold hover:bg-[#ECE8DD]"
              >
                View asset gallery status
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[var(--hairline-light-strong)] bg-white rounded-[4px] p-6 md:p-8 flex flex-col justify-between gap-6">
            <AuthenticAssetPlaceholder
              title={current.title}
              caption={current.photoRequirement}
              referenceCode="CLINIC PHOTOGRAPHY PENDING"
              aspectClass="aspect-[16/9]"
            />

            <div className="space-y-3" role="tabpanel">
              <h3 className="font-serif text-2xl text-[#123D3A] font-medium">
                {current.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#202523]">
                {current.description}
              </p>
              <ul className="pt-2 space-y-1.5 text-sm text-[#4E5955] list-disc pl-5">
                {current.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
