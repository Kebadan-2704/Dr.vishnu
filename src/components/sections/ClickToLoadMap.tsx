'use client';

import React, { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';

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
  const [mapLoaded, setMapLoaded] = useState(false);

  const bbox = coordinates
    ? `${coordinates.lng - 0.005},${coordinates.lat - 0.004},${coordinates.lng + 0.005},${coordinates.lat + 0.004}`
    : null;

  return (
    <div className="h-full border border-[var(--hairline-light-strong)] bg-white rounded-[4px] overflow-hidden flex flex-col">
      {mapLoaded && coordinates && bbox ? (
        <div className="flex-1 min-h-[280px] w-full bg-[#ECE8DD]">
          <iframe
            title="Map showing Bellie Dental Clinic in R.S. Puram, Coimbatore"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${coordinates.lat},${coordinates.lng}`}
            className="h-full w-full border-0"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="flex-1 p-6 md:p-8 bg-[#ECE8DD]/65 flex flex-col justify-between min-h-[280px]">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#123D3A] text-white shrink-0">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#6B5836] font-semibold">
                Privacy-First Map Preview
              </p>
              <h3 className="mt-1 font-serif text-2xl text-[#123D3A] font-medium">
                Bellie Dental Clinic · R.S. Puram
              </h3>
              <p className="mt-2 text-sm text-[#202523] leading-relaxed">
                {addressFormatted}
              </p>
              <p className="mt-3 text-xs text-[#4E5955] leading-relaxed">
                External map embeds load only when requested by the visitor to keep third-party requests minimal on initial page load.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[var(--hairline-light)] flex flex-wrap items-center gap-3">
            {coordinates ? (
              <button
                type="button"
                onClick={() => setMapLoaded(true)}
                className="min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors cursor-pointer"
              >
                Load Interactive Map
              </button>
            ) : (
              <span className="text-xs text-[#4E5955] bg-white px-3 py-2 rounded-[4px] border border-[var(--hairline-light)]">
                Exact clinic GPS coordinates awaiting verification for embedded map view
              </span>
            )}

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2.5 inline-flex items-center gap-2 rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-medium hover:bg-[#123D3A] hover:text-white transition-colors"
            >
              <span>Open Directions</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
