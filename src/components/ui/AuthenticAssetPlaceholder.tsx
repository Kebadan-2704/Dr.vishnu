import React from 'react';
import { Camera } from 'lucide-react';

interface AuthenticAssetPlaceholderProps {
  readonly title: string;
  readonly caption: string;
  readonly aspectClass?: string;
  readonly dark?: boolean;
  readonly referenceCode?: string;
}

/**
 * Editorial placeholder used strictly where authentic photography (doctor portrait,
 * clinic interiors, family portraits, archival photos) has not yet been supplied.
 * Never substitutes AI-generated faces or generic stock imagery.
 */
export function AuthenticAssetPlaceholder({
  title,
  caption,
  aspectClass = 'aspect-[4/5]',
  dark = false,
  referenceCode = 'ASSET PENDING',
}: AuthenticAssetPlaceholderProps) {
  return (
    <div
      role="region"
      aria-label={`${title} — ${caption}`}
      className={`relative overflow-hidden rounded-[4px] border flex flex-col justify-between p-6 md:p-8 ${aspectClass} ${
        dark
          ? 'bg-[#132C29] border-[var(--hairline-dark)] text-[#F5F3ED]'
          : 'bg-[#ECE8DD] border-[var(--hairline-light-strong)] text-[#123D3A]'
      }`}
    >
      {/* Restrained architectural framing corners */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 480"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        preserveAspectRatio="none"
      >
        <path
          d="M20 44V20H44M356 20H380V44M20 436V460H44M356 460H380V436"
          fill="none"
          stroke={dark ? '#C9D8D3' : '#123D3A'}
          strokeWidth="1"
        />
        <circle
          cx="200"
          cy="236"
          r="92"
          fill="none"
          stroke="#B49A70"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className={`text-xs font-medium tracking-[0.12em] uppercase ${
            dark ? 'text-[#B49A70]' : 'text-[#6B5836]'
          }`}
        >
          {referenceCode}
        </span>
        <span
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${
            dark
              ? 'border-[var(--hairline-dark)] text-[#C9D8D3]'
              : 'border-[var(--hairline-light-strong)] text-[#123D3A]'
          }`}
        >
          <Camera className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <div className="relative z-10 my-auto py-8 text-center">
        <p
          className={`font-serif text-2xl md:text-3xl leading-snug ${
            dark ? 'text-[#F5F3ED]' : 'text-[#123D3A]'
          }`}
        >
          {title}
        </p>
        <p
          className={`mt-3 mx-auto max-w-[32ch] text-sm leading-relaxed ${
            dark ? 'text-[#C9D8D3]' : 'text-[#202523]'
          }`}
        >
          {caption}
        </p>
      </div>

      <div
        className={`relative z-10 border-t pt-3 text-xs ${
          dark
            ? 'border-[var(--hairline-dark)] text-[#C9D8D3]'
            : 'border-[var(--hairline-light)] text-[#4E5955]'
        }`}
      >
        Authentic clinic &amp; doctor photography only — no stock substitutions
      </div>
    </div>
  );
}
