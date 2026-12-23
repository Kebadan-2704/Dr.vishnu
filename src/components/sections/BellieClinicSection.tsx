'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { m } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { bellieDentalHistory } from '@/content/clinic/bellie-dental';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { MOTION_SPRINGS } from '@/lib/motion/tokens';
import { useLocale } from '@/hooks/use-locale';

function ZoneArchitecturalIcon({
  zoneId,
  active,
}: {
  readonly zoneId: string;
  readonly active: boolean;
}) {
  const stroke = active ? '#DECAA6' : '#C9D8D3';
  const fillOpacity = active ? 0.22 : 0.08;

  switch (zoneId) {
    case 'reception-consultation':
      return (
        <g stroke={stroke} fill="none">
          {/* Curved reception desk + patient & family seats */}
          <path d="M22 66C22 44 68 44 68 66" strokeWidth="1.6" />
          <circle cx="33" cy="36" r="5" fill="#B49A70" fillOpacity={fillOpacity} />
          <circle cx="57" cy="36" r="5" fill="#B49A70" fillOpacity={fillOpacity} />
          <rect x="26" y="72" width="38" height="10" rx="2" strokeOpacity="0.65" />
        </g>
      );
    case 'treatment-rooms':
      return (
        <g stroke={stroke} fill="none">
          {/* Reclinable dental operatory chair & overhead light arm */}
          <path d="M28 74L42 46L66 58" strokeWidth="2" strokeLinecap="round" />
          <circle cx="46" cy="28" r="8" strokeOpacity="0.9" fill="#B49A70" fillOpacity={fillOpacity} />
          <line x1="20" y1="28" x2="38" y2="28" strokeOpacity="0.55" strokeDasharray="2 2" />
        </g>
      );
    case 'digital-imaging':
      return (
        <g stroke={stroke} fill="none">
          {/* 360-deg CBCT gantry ring + optical scanner sensor beam */}
          <circle cx="45" cy="52" r="22" strokeWidth="1.5" strokeDasharray="5 3" />
          <circle cx="45" cy="52" r="10" fill="#B49A70" fillOpacity={fillOpacity} />
          <line x1="18" y1="52" x2="72" y2="52" strokeOpacity="0.45" />
          <line x1="45" y1="24" x2="45" y2="80" strokeOpacity="0.45" />
        </g>
      );
    case 'sterilization':
      return (
        <g stroke={stroke} fill="none">
          {/* Segregated reprocessing workflow chambers */}
          <rect x="18" y="34" width="22" height="36" rx="2" fill="#B49A70" fillOpacity={fillOpacity} />
          <rect x="50" y="34" width="22" height="36" rx="2" />
          <path d="M40 52H50" strokeWidth="1.8" />
          <circle cx="29" cy="48" r="4" />
          <circle cx="61" cy="48" r="4" />
        </g>
      );
    default:
      return (
        <g stroke={stroke} fill="none">
          {/* Bilingual collaborative round-table space */}
          <circle cx="45" cy="52" r="15" fill="#B49A70" fillOpacity={fillOpacity} />
          <circle cx="45" cy="27" r="4" />
          <circle cx="22" cy="58" r="4" />
          <circle cx="68" cy="58" r="4" />
        </g>
      );
  }
}

export function BellieClinicSection() {
  const { locale, dict } = useLocale();
  const zones = bellieDentalHistory.facilityZones;
  const [selectedId, setSelectedId] = useState(zones[0]!.id);
  const currentIndex = Math.max(
    0,
    zones.findIndex((z) => z.id === selectedId)
  );
  const current = zones[currentIndex] ?? zones[0]!;

  return (
    <section
      aria-labelledby="clinic-showcase-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#F5F3ED]"
    >
      <div className="editorial-container space-y-10">
        {/* Top Asymmetric Split Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[var(--hairline-light)] pb-7">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <MonoTelemetry className="text-[#6B5836]">06</MonoTelemetry>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                {dict.clinicEyebrow}
              </p>
            </div>
            <KineticHeading
              as="h2"
              id="clinic-showcase-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.09] text-[#123D3A]"
            >
              {dict.clinicHeadline}
            </KineticHeading>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#202523]">
              {dict.clinicLead}
            </p>
          </div>
        </div>

        {/* Distinct Architectural Layout: Horizontal 5-Bay Floorplan Strip ABOVE Full-Width Spatial Dossier */}
        <div className="space-y-6">
          <div
            role="tablist"
            aria-label={locale === 'ta' ? 'கிளினிக் பகுதிகள்' : 'Clinic areas'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-y border-[var(--hairline-light-strong)] divide-y sm:divide-y-0 lg:divide-x divide-[var(--hairline-light)] bg-[#FAF8F3]"
          >
            {zones.map((zone, idx) => {
              const active = zone.id === current.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(zone.id)}
                  className={`relative p-4 text-left transition-colors cursor-pointer flex flex-col justify-between min-h-[104px] ${
                    active
                      ? 'bg-[#123D3A] text-white'
                      : 'text-[#123D3A] hover:bg-[#ECE8DD]/75'
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="clinic-zone-bar"
                      transition={MOTION_SPRINGS.indicator}
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-[#B49A70]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <MonoTelemetry
                      className={active ? 'text-[#DECAA6]' : 'text-[#6B5836]'}
                    >
                      {locale === 'ta' ? `பிரிவு 0${idx + 1}` : `BAY 0${idx + 1}`}
                    </MonoTelemetry>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        active ? 'bg-[#B49A70]' : 'bg-[#123D3A]/25'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="mt-2 font-serif text-lg font-medium leading-snug">
                    {locale === 'ta' ? zone.tamilTitle : zone.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Full-Width Spatial Schematic (Dark Studio) + Clinical Facility Detail */}
          <div
            role="tabpanel"
            className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--hairline-light-strong)] rounded-[2px] overflow-hidden bg-[#FAF8F3]"
          >
            <div className="lg:col-span-6 bg-[#102523] p-6 md:p-8 text-[#F5F3ED] flex flex-col justify-between space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-dark)] pb-3">
                <MonoTelemetry className="text-[#DECAA6]">
                  {locale === 'ta'
                    ? `மருத்துவப் பிரிவு 0${currentIndex + 1} / 05`
                    : `ARCHITECTURAL FLOORPLAN · BAY 0${currentIndex + 1} / 05`}
                </MonoTelemetry>
                <MonoTelemetry className="text-[#C9D8D3]/80">
                  {locale === 'ta' ? 'ஆர்.எஸ். புரம் · கோவை' : 'R.S. PURAM · COIMBATORE'}
                </MonoTelemetry>
              </div>

              {/* 5 Distinct Architectural Zone Blueprints */}
              <svg
                viewBox="0 0 560 140"
                role="img"
                aria-label={
                  locale === 'ta'
                    ? `${current.tamilTitle} பகுதியைக் காட்டும் கிளினிக் தரை வரைபடம்`
                    : `Architectural floorplan highlighting ${current.title}`
                }
                className="w-full h-auto"
              >
                <rect
                  x="8"
                  y="10"
                  width="544"
                  height="120"
                  fill="none"
                  stroke="#C9D8D3"
                  strokeOpacity="0.22"
                />
                {zones.map((z, i) => {
                  const x = 18 + i * 106;
                  const isActive = z.id === current.id;
                  return (
                    <g
                      key={z.id}
                      transform={`translate(${x}, 20)`}
                      onClick={() => setSelectedId(z.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="0"
                        y="0"
                        width="96"
                        height="100"
                        fill={isActive ? '#B49A70' : '#15312E'}
                        fillOpacity={isActive ? 0.16 : 0.85}
                        stroke={isActive ? '#DECAA6' : '#C9D8D3'}
                        strokeOpacity={isActive ? 1 : 0.25}
                        strokeWidth={isActive ? 1.75 : 1}
                      />
                      <text
                        x="10"
                        y="18"
                        fill={isActive ? '#DECAA6' : '#C9D8D3'}
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        0{i + 1}
                      </text>
                      <ZoneArchitecturalIcon zoneId={z.id} active={isActive} />
                    </g>
                  );
                })}
              </svg>

              <p className="text-xs text-[#C9D8D3]/80 border-t border-[var(--hairline-dark)] pt-3">
                {locale === 'ta' ? current.tamilPhotoRequirement : current.photoRequirement}
              </p>
            </div>

            <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6B5836]">
                  {locale === 'ta' ? current.tamilSubtitle : current.subtitle}
                </p>
                <h3 className="font-serif text-3xl text-[#123D3A] font-medium">
                  {locale === 'ta' ? current.tamilTitle : current.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#202523]">
                  {locale === 'ta' ? current.tamilDescription : current.description}
                </p>
                <ul className="pt-3 space-y-2 text-sm text-[#4E5955] border-t border-[var(--hairline-light)]">
                  {(locale === 'ta' ? current.tamilHighlights : current.highlights).map((h) => (
                    <li key={h} className="flex items-start gap-2.5 pt-1">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B49A70] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--hairline-light)]">
                <Link
                  href="/bellie-dental"
                  className="min-h-[46px] px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D]"
                >
                  <span>{dict.clinicExploreCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
                </Link>
                <Link
                  href="/gallery"
                  className="editorial-link min-h-[44px] px-2 text-sm font-semibold text-[#123D3A]"
                >
                  <span>{dict.clinicGalleryCta}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
