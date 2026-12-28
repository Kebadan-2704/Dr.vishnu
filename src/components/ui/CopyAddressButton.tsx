'use client';

import React, { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';

interface CopyAddressButtonProps {
  readonly addressText: string;
}

export function CopyAddressButton({ addressText }: CopyAddressButtonProps) {
  const { locale } = useLocale();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(addressText);
        setCopied(true);
      }
    } catch {
      // Fallback: ignore if clipboard access is blocked
    }
  };

  return (
    <div className="pt-2.5 flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="min-h-[44px] px-3.5 py-2 inline-flex items-center gap-2 rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-xs font-semibold text-[#0D1E33] hover:border-[#B89352] transition-colors cursor-pointer"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-[#7A5B28]" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5 text-[#7A5B28]" aria-hidden="true" />
        )}
        <span>
          {copied
            ? locale === 'ta'
              ? 'முகவரி நகலெடுக்கப்பட்டது'
              : 'Address copied'
            : locale === 'ta'
            ? 'முகவரியை நகலெடுக்கவும்'
            : 'Copy Clinic Address'}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied
          ? locale === 'ta'
            ? 'கிளினிக் முகவரி நகலெடுக்கப்பட்டது'
            : 'Clinic address copied to clipboard'
          : ''}
      </span>
    </div>
  );
}
