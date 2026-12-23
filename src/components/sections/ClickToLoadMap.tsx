'use client';

import React, { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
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

  return (
    <div className="h-full border border-[var(--hairline-light-strong)] bg-[#FAF8F3] rounded-[2px] overflow-hidden flex flex-col">
      {mapLoaded && coordinates && bbox ? (
        <div className="flex-1 min-h-[290px] w-full bg-[#ECE8DD]">
          <iframe
            title="Map showing Bellie Dental Clinic in R.S. Puram, Coimbatore"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${coordinates.lat},${coordinates.lng}`}
            className="h-full w-full border-0"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="relative flex-1 p-6 md:p-8 bg-[#102523] text-[#F5F3ED] flex flex-col justify-between min-h-[290px] overflow-hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 600 320"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
            preserveAspectRatio="none"
          >
            <line x1="0" y1="80" x2="600" y2="80" stroke="#C9D8D3" strokeWidth="0.7" />
            <line x1="0" y1="160" x2="600" y2="160" stroke="#B49A70" strokeWidth="0.9" strokeDasharray="4 4" />
            <line x1="0" y1="240" x2="600" y2="240" stroke="#C9D8D3" strokeWidth="0.7" />
            <line x1="150" y1="0" x2="150" y2="320" stroke="#C9D8D3" strokeWidth="0.7" />
            <line x1="360" y1="0" x2="360" y2="320" stroke="#B49A70" strokeWidth="0.9" strokeDasharray="4 4" />
            <circle cx="360" cy="160" r="56" fill="none" stroke="#B49A70" strokeWidth="1" />
            <circle cx="360" cy="160" r="18" fill="none" stroke="#DECAA6" strokeWidth="1.2" />
            <circle cx="360" cy="160" r="4" fill="#DECAA6" />
          </svg>

          <div className="relative z-10 flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#15312E] border border-[var(--hairline-dark-strong)] text-[#DECAA6] shrink-0">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <MonoTelemetry className="text-[#DECAA6]">
                {locale === 'ta'
                  ? 'ஆர்.எஸ். புரம் · கோவை · தனியுரிமை வரைபடம்'
                  : 'R.S. PURAM · COIMBATORE · PRIVACY-FIRST MAP'}
              </MonoTelemetry>
              <h3 className="mt-1.5 font-serif text-2xl md:text-3xl text-white font-medium">
                {locale === 'ta' ? 'பெல்லி டென்டல் கிளினிக்' : 'Bellie Dental Clinic'}
              </h3>
              <p className="mt-2 text-sm text-[#C9D8D3] leading-relaxed max-w-[46ch]">
                {locale === 'ta'
                  ? '28, கௌலி பிரவுன் ரோடு, ஆர்.எஸ். புரம், குமரன் மருத்துவமனை அருகில், கோயம்புத்தூர், தமிழ்நாடு'
                  : addressFormatted}
              </p>
              <p className="mt-3 text-xs text-[#C9D8D3]/75 leading-relaxed max-w-[48ch]">
                {locale === 'ta'
                  ? 'உங்கள் தனியுரிமையைப் பாதுகாக்க நீங்கள் கோரும்போது மட்டுமே வெளிப்புற வரைபடம் ஏற்றப்படும்.'
                  : 'Third-party map embeds stay paused until requested so your browsing session avoids unprompted external tracking.'}
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-6 pt-5 border-t border-[var(--hairline-dark)] flex flex-wrap items-center gap-3">
            {coordinates ? (
              <button
                type="button"
                onClick={() => setMapLoaded(true)}
                className="min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[#F5F3ED] text-[#102523] text-sm font-semibold hover:bg-[#E1EAE6] transition-colors cursor-pointer"
              >
                {locale === 'ta' ? 'வரைபடத்தைத் திறக்கவும்' : 'Load Interactive Map'}
              </button>
            ) : (
              <span className="text-xs text-[#C9D8D3] bg-[#15312E] px-3.5 py-2 rounded-[4px] border border-[var(--hairline-dark)]">
                {locale === 'ta'
                  ? 'நேரடி கிளினிக் வரைபட இணைப்பு சரிபார்ப்பில் உள்ளது'
                  : 'Embedded map pin awaiting verified clinic coordinates'}
              </span>
            )}

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2.5 inline-flex items-center gap-2 rounded-[4px] border border-[#DECAA6]/60 text-[#F5F3ED] text-sm font-medium hover:bg-[#123D3A] transition-colors"
            >
              <span>{locale === 'ta' ? 'வழிகாட்டி திறக்கவும்' : 'Open Directions'}</span>
              <ExternalLink className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
