import React from 'react';
import { Camera } from 'lucide-react';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';

interface AuthenticAssetPlaceholderProps {
  readonly title: string;
  readonly caption: string;
  readonly aspectClass?: string;
  readonly dark?: boolean;
  readonly referenceCode?: string;
  readonly footerLabel?: string;
}

/**
 * Refined archival folio plate used strictly where authentic photography
 * (doctor portrait, clinic rooms, family archive) is prepared with clinic approval.
 * Uses min-h fluid sizing on narrow mobile screens so text never clips or collides.
 */
export function AuthenticAssetPlaceholder({
  title,
  caption,
  aspectClass = 'min-h-[210px] sm:min-h-0 sm:aspect-[16/10]',
  dark = false,
  referenceCode = 'ARCHIVAL FOLIO',
  footerLabel = 'Authentic photography curated with clinic verification',
}: AuthenticAssetPlaceholderProps) {
  return (
    <div
      role="region"
      aria-label={`${title} — ${caption}`}
      className={`relative overflow-hidden rounded-[2px] border flex flex-col justify-between p-5 sm:p-6 ${aspectClass} ${
        dark
          ? 'bg-[#132C29] border-[var(--hairline-dark-strong)] text-[#F5F3ED]'
          : 'bg-[#FAF8F3] border-[var(--hairline-light-strong)] text-[#123D3A]'
      }`}
    >
      {/* Subtle architectural reticle watermark instead of barren blank slab */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 160"
        className={`pointer-events-none absolute right-2 bottom-2 h-24 w-36 opacity-[0.07] ${
          dark ? 'text-[#F5F3ED]' : 'text-[#123D3A]'
        }`}
        fill="none"
      >
        <circle cx="160" cy="80" r="56" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="160" cy="80" r="32" stroke="currentColor" strokeDasharray="3 3" />
        <line x1="88" y1="80" x2="232" y2="80" stroke="currentColor" />
        <line x1="160" y1="12" x2="160" y2="148" stroke="currentColor" />
      </svg>

      {/* Architectural corner registration marks — kept clear of compact mobile padding */}
      <span
        aria-hidden="true"
        className={`pointer-events-none hidden sm:block absolute left-3 top-3 h-3 w-3 border-l border-t ${
          dark ? 'border-[#B49A70]/60' : 'border-[#123D3A]/35'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none hidden sm:block absolute right-3 top-3 h-3 w-3 border-r border-t ${
          dark ? 'border-[#B49A70]/60' : 'border-[#123D3A]/35'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none hidden sm:block absolute left-3 bottom-3 h-3 w-3 border-l border-b ${
          dark ? 'border-[#B49A70]/60' : 'border-[#123D3A]/35'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none hidden sm:block absolute right-3 bottom-3 h-3 w-3 border-r border-b ${
          dark ? 'border-[#B49A70]/60' : 'border-[#123D3A]/35'
        }`}
      />

      <div className="relative z-10 flex items-center justify-between gap-3 border-b pb-2.5 border-current/10">
        <MonoTelemetry
          className={`whitespace-nowrap ${dark ? 'text-[#DECAA6]' : 'text-[#6B5836]'}`}
        >
          {referenceCode}
        </MonoTelemetry>
        <Camera
          className={`h-4 w-4 shrink-0 ${dark ? 'text-[#C9D8D3]' : 'text-[#6B5836]'}`}
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 my-auto py-3">
        <p
          className={`font-serif text-lg sm:text-xl md:text-2xl leading-snug ${
            dark ? 'text-[#F5F3ED]' : 'text-[#123D3A]'
          }`}
        >
          {title}
        </p>
        <p
          className={`mt-1.5 max-w-[40ch] text-xs sm:text-sm leading-relaxed ${
            dark ? 'text-[#C9D8D3]' : 'text-[#4E5955]'
          }`}
        >
          {caption}
        </p>
      </div>

      <div
        className={`relative z-10 border-t pt-2.5 text-[11px] font-mono uppercase tracking-[0.08em] leading-snug ${
          dark
            ? 'border-[var(--hairline-dark)] text-[#C9D8D3]/75'
            : 'border-[var(--hairline-light)] text-[#4E5955]'
        }`}
      >
        {footerLabel}
      </div>
    </div>
  );
}
