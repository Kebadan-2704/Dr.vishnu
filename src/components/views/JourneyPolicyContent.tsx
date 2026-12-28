'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';

export function JourneyPolicyContent() {
  const { locale, dict } = useLocale();

  return (
    <section className="editorial-section bg-[#EFECE5]">
      <div className="editorial-container max-w-3xl space-y-5">
        <h2 className="font-serif text-3xl text-[#0D1E33] font-medium">
          {locale === 'ta'
            ? 'ஆவண & கல்விப் பதிவு நெறிமுறை'
            : 'Archival & Academic Record Policy'}
        </h2>
        <p className="text-base leading-relaxed text-[#16202C]">
          {locale === 'ta'
            ? 'இப்பக்கத்தில் உள்ள மருத்துவப் பயணக் குறிப்புகள் சென்னை மற்றும் கோவையில் மருத்துவர் விஷ்ணுவின் சரிபார்க்கப்பட்ட மருத்துவப் பணியைப் பிரதிபலிக்கின்றன. பட்டம் பெற்ற தேதிகள், பதிவு எண்கள் மற்றும் பழைய ஆவணங்கள் அசல் சான்றிதழ்கள் சரிபார்க்கப்பட்ட பிறகே சேர்க்கப்படும்.'
            : 'Clinical milestone summaries on this page reflect Dr. Vishnu’s verified career progression across Chennai and Coimbatore. Specific institutional degree dates, university registration identifiers, and archival transition records are added strictly from original official documents.'}
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/bellie-dental"
            prefetch={false}
            className="min-h-[46px] px-6 py-2.5 inline-flex items-center gap-2 rounded-[3px] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors"
          >
            <span>
              {locale === 'ta'
                ? 'பெல்லி டென்டல் கிளினிக் வரலாற்றைப் பார்க்க'
                : 'Explore Bellie Dental Clinic history'}
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
          </Link>
          <Link
            href="/appointment"
            prefetch={false}
            className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-[#0D1E33] text-sm font-semibold hover:bg-[#F8F8F6] transition-colors"
          >
            {dict.contactAppointmentCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
