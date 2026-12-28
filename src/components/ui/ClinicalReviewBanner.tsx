'use client';

import React from 'react';
import { Info } from 'lucide-react';
import type { ClinicalReviewMeta } from '@/types/governance';
import { useLocale } from '@/hooks/use-locale';

interface GovernanceNoticeProps {
  readonly review: ClinicalReviewMeta;
  readonly disclaimer?: string;
}

export function ClinicalReviewBanner({ review, disclaimer }: GovernanceNoticeProps) {
  const { locale } = useLocale();

  return (
    <aside
      aria-label={locale === 'ta' ? 'மருத்துவக் கல்வி அறிவிப்பு' : 'Patient education notice'}
      className="border-l-2 border-[#B89352] bg-[#EFECE5] p-4 sm:p-5 text-xs sm:text-sm text-[#16202C]"
    >
      <div className="flex items-start gap-3">
        <Info
          className="h-4 w-4 sm:h-5 sm:w-5 text-[#0D1E33] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="font-semibold text-[#0D1E33]">
            {locale === 'ta'
              ? 'நோயாளர் கல்வி வழிகாட்டி — நேரடிப் பரிசோதனைக்குப் பின் தனிப்பட்ட சிகிச்சை'
              : review.reviewStatus === 'APPROVED'
              ? `Clinically reviewed by ${review.reviewerLabel}${
                  review.lastReviewedDate ? ` on ${review.lastReviewedDate}` : ''
                }`
              : review.reviewerLabel}
          </p>
          <p className="text-[#4B5866] leading-relaxed">
            {locale === 'ta'
              ? 'மருத்துவர் விஷ்ணுவுடனான நேரடி ஆலோசனைக்கு முன் பொதுவான பல் மருத்துவ விவரங்களைப் புரிந்துகொள்ள உதவும் வழிகாட்டி.'
              : review.note}
          </p>
          {disclaimer && (
            <p className="text-[#16202C] pt-1 border-t border-[var(--hairline-light)] leading-relaxed">
              {locale === 'ta'
                ? 'இந்தத் தகவல் பொதுவான புரிதலுக்காக மட்டுமே; நேரடி மருத்துவப் பரிசோதனைக்கு மாற்றாகாது.'
                : disclaimer}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
