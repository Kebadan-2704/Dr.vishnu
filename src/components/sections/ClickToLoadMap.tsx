'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Compass,
  ExternalLink,
  Languages,
  MapPin,
  Navigation,
} from 'lucide-react';
import { SapphireGoldBackdrop } from '@/components/three/SapphireGoldBackdrop';
import { OrnatePhotoFrame } from '@/components/ui/OrnateDecor';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

interface ClickToLoadMapProps {
  readonly addressFormatted: string;
  readonly directionsUrl: string;
  readonly coordinates: { readonly lat: number; readonly lng: number } | null;
}

export function ClickToLoadMap({
  addressFormatted,
  directionsUrl,
  coordinates,
}: ClickToLoadMapProps) {
  const { locale } = useLocale();
  const [mapLoaded, setMapLoaded] = useState(false);

  const bbox = coordinates
    ? `${coordinates.lng - 0.005},${coordinates.lat - 0.004},${coordinates.lng + 0.005},${coordinates.lat + 0.004}`
    : null;

  const arrivalCheckpoints = [
    {
      icon: Navigation,
      label: locale === 'ta' ? 'முக்கிய அடையாளம்' : 'Landmark Approach',
      detail:
        locale === 'ta'
          ? 'குமரன் மருத்துவமனை அருகில், கௌலி பிரவுன் ரோடு'
          : 'Off Cowley Brown Road, near Kumaran Hospital',
    },
    {
      icon: Building2,
      label: locale === 'ta' ? 'அணுகல் பகுதி' : 'Neighbourhood Access',
      detail:
        locale === 'ta'
          ? 'ஆர்.எஸ். புரம், ரேஸ் கோர்ஸ், சாய்பாபா காலனி & டவுன் ஹால்'
          : 'Central R.S. Puram · Race Course & Saibaba Colony nearby',
    },
    {
      icon: Languages,
      label: locale === 'ta' ? 'மருத்துவ வரவேற்பு' : 'Chairside Comfort',
      detail:
        locale === 'ta'
          ? 'தமிழ் & ஆங்கில வழிகாட்டுதல் · மூத்த குடிமக்களுக்கு ஏற்றது'
          : 'English & தமிழ் guidance · Family companions welcome',
    },
  ] as const;

  return (
    <OrnatePhotoFrame variant="dark" className="h-full flex flex-col">
      <div className="relative flex-1 rounded-[2px] bg-[#081423] text-[#F8F8F6] overflow-hidden flex flex-col min-h-[340px]">
        {mapLoaded && coordinates && bbox ? (
          <div className="flex-1 min-h-[320px] w-full bg-[#081423]">
            <iframe
              title="Map showing Bellie Dental Clinic in R.S. Puram, Coimbatore"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${coordinates.lat},${coordinates.lng}`}
              className="h-full w-full border-0"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="relative flex-1 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden">
            <SapphireGoldBackdrop mode="svg" tone="abyss" intensity="rich" />

            {/* Top Row: Clinic Identity Header + Champagne-Gold Visitor Wayfinding Ledger */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-6 space-y-3.5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#B89352]/65 bg-[#0D1E33] text-[#E8CC96] shadow-[inset_0_1px_0_rgba(232,204,150,0.28)] shrink-0">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <MonoTelemetry className="text-[#E8CC96]">
                      {locale === 'ta'
                        ? 'ஆர்.எஸ். புரம் · கோயம்புத்தூர்'
                        : 'R.S. PURAM · COIMBATORE'}
                    </MonoTelemetry>
                    <p className="text-[11px] text-[#CBD5E1] mt-0.5">
                      {locale === 'ta'
                        ? 'நிறுவப்பட்டது: 1960-கள்'
                        : 'Established Late 1960s'}
                    </p>
                  </div>
                </div>

                <h3 className="font-serif text-3xl sm:text-[2.1rem] text-white font-medium leading-[1.08]">
                  {locale === 'ta' ? 'பெல்லி டென்டல் கிளினிக்' : 'Bellie Dental Clinic'}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#E2E8F0] leading-relaxed max-w-[38ch]">
                  {locale === 'ta'
                    ? '28, கௌலி பிரவுன் ரோடு, ஆர்.எஸ். புரம், குமரன் மருத்துவமனை அருகில், கோயம்புத்தூர், தமிழ்நாடு'
                    : addressFormatted}
                </p>

                <p className="border-l-2 border-[#B89352] pl-3.5 text-xs text-[#CBD5E1] leading-relaxed max-w-[38ch]">
                  {locale === 'ta'
                    ? 'டாக்டர் கேப்டன் ஆர். பெல்லி அவர்களால் நிறுவப்பட்டு ஐந்து தசாப்தங்களாகத் தொடரும் மருத்துவ இல்லம்.'
                    : 'Serving R.S. Puram families across five decades under the legacy founded by Dr. Capt. R. Bellie.'}
                </p>
              </div>

              {/* Right Panel: Structured Architectural Arrival & Wayfinding Plaque */}
              <div className="md:col-span-6 relative rounded-[2px] border border-[#B89352]/45 bg-[#0B1B30]/85 p-4 sm:p-5 backdrop-blur-xs shadow-[inset_0_1px_0_rgba(232,204,150,0.16)]">
                <div className="flex items-center justify-between border-b border-[#B89352]/30 pb-2.5 mb-3.5">
                  <MonoTelemetry className="text-[#E8CC96]">
                    {locale === 'ta' ? 'வருகையாளர் வழிகாட்டி' : 'VISITOR ARRIVAL GUIDE'}
                  </MonoTelemetry>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rotate-45 border border-[#E8CC96] bg-[#B89352]/30 shrink-0"
                  />
                </div>

                <ul className="divide-y divide-[#B89352]/20">
                  {arrivalCheckpoints.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.label}
                        className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-3"
                      >
                        <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-[2px] border border-[#B89352]/40 bg-[#081423] text-[#E8CC96] shrink-0">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#E8CC96]">
                            {item.label}
                          </p>
                          <p className="text-xs sm:text-[13px] text-[#E2E8F0] leading-snug mt-0.5">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Bottom Gold-Trimmed Conversion & Directions Bar */}
            <div className="relative z-10 mt-auto pt-5 border-t border-[#B89352]/30 flex flex-wrap items-center gap-3">
              {directionsUrl && (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-5 py-2.5 inline-flex items-center gap-2 rounded-[3px] bg-white text-[#081423] text-sm font-semibold hover:bg-[#EFECE5] transition-colors shadow-sm"
                >
                  <span>
                    {locale === 'ta'
                      ? 'Google வரைபடத்தில் பார்க்க'
                      : 'Open Google Maps Directions'}
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#7A5B28]" aria-hidden="true" />
                </a>
              )}

              {coordinates ? (
                <button
                  type="button"
                  onClick={() => setMapLoaded(true)}
                  className="min-h-[46px] px-4 py-2.5 rounded-[3px] border border-[#B89352]/55 bg-[#0F233A]/85 text-[#E8CC96] text-sm font-semibold hover:border-[#E8CC96] hover:text-white transition-colors cursor-pointer"
                >
                  {locale === 'ta' ? 'வரைபடத்தைத் திறக்கவும்' : 'Load Street Map'}
                </button>
              ) : (
                <Link
                  href="/bellie-dental"
                  prefetch={false}
                  className="min-h-[46px] px-4 py-2.5 inline-flex items-center gap-2 rounded-[3px] border border-[#B89352]/50 bg-[#0F233A]/85 text-[#E8CC96] text-sm font-semibold hover:border-[#E8CC96] hover:text-white transition-colors"
                >
                  <Compass className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
                  <span>
                    {locale === 'ta'
                      ? 'கிளினிக் வசதிகள் & வரலாறு'
                      : 'Clinic rooms & heritage'}
                  </span>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </OrnatePhotoFrame>
  );
}
