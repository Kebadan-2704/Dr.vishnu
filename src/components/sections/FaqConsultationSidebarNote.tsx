'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';

interface FaqConsultationSidebarNoteProps {
  readonly directionsUrl?: string | null;
}

export function FaqConsultationSidebarNote({
  directionsUrl = null,
}: FaqConsultationSidebarNoteProps) {
  const { locale, dict } = useLocale();

  return (
    <div className="bg-[#EFECE5] border border-[var(--hairline-light-strong)] rounded-[2px] p-6 space-y-5">
      <div className="space-y-2 border-b border-[var(--hairline-light-strong)] pb-4">
        <p className="text-xs font-semibold tracking-[0.03em] text-[#7A5B28]">
          {locale === 'ta' ? 'நேரடி ஆலோசனை' : 'In-person evaluation'}
        </p>
        <h2 className="font-serif text-2xl text-[#0D1E33] font-medium leading-snug">
          {locale === 'ta'
            ? 'உங்கள் பல்லிற்கான தனிப்பட்ட ஆலோசனை'
            : 'Speak With Bellie Dental Clinic'}
        </h2>
        <p className="text-sm leading-relaxed text-[#4B5866]">
          {locale === 'ta'
            ? 'இங்குள்ள பதில்கள் தமிழ் மற்றும் ஆங்கிலத்தில் பொதுவான வழிகாட்டுதலுக்காக மட்டுமே; நேரடிப் பல் பரிசோதனைக்கு மாற்றாகாது.'
            : 'All answers provide general clinical orientation in English and Tamil and do not replace an in-person dental examination.'}
        </p>
      </div>

      <div className="flex items-start gap-2.5 text-sm text-[#16202C]">
        <MapPin className="h-4 w-4 text-[#7A5B28] shrink-0 mt-1" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-[#4B5866]">
          {locale === 'ta'
            ? '28, கௌலி பிரவுன் ரோடு, ஆர்.எஸ். புரம், குமரன் மருத்துவமனை அருகில், கோயம்புத்தூர்'
            : '28, Cowley Brown Road, R.S. Puram, Near Kumaran Hospital, Coimbatore'}
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        <Link
          href="/appointment"
          prefetch={false}
          className="min-h-[46px] px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-[3px] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors"
        >
          <span>{dict.contactAppointmentCta}</span>
          <ArrowUpRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
        </Link>
        {directionsUrl && (
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2 inline-flex items-center justify-center gap-1.5 rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-[#0D1E33] text-sm font-medium hover:bg-[#F8F8F6] transition-colors"
          >
            <span>{dict.mobileDirectionsLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#7A5B28]" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
