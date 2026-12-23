import React from 'react';
import { ShieldAlert } from 'lucide-react';
import type { ClinicalReviewMeta } from '@/types/governance';

interface GovernanceNoticeProps {
  readonly review: ClinicalReviewMeta;
  readonly disclaimer?: string;
}

export function ClinicalReviewBanner({ review, disclaimer }: GovernanceNoticeProps) {
  return (
    <aside
      aria-label="Clinical content review status"
      className="border-l-2 border-[#B49A70] bg-[#FAF8F3] border-y border-r border-y-[var(--hairline-light)] border-r-[var(--hairline-light)] rounded-[2px] p-3.5 sm:p-4 text-xs sm:text-sm text-[#202523]"
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        <ShieldAlert
          className="h-4 w-4 sm:h-5 sm:w-5 text-[#123D3A] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="font-semibold text-[#123D3A]">
            {review.reviewStatus === 'APPROVED'
              ? `Clinically reviewed by ${review.reviewerLabel}${
                  review.lastReviewedDate ? ` on ${review.lastReviewedDate}` : ''
                }`
              : review.reviewerLabel}
          </p>
          <p className="text-[#4E5955] leading-relaxed">{review.note}</p>
          {disclaimer && (
            <p className="text-[#202523] pt-1 border-t border-[var(--hairline-light)] leading-relaxed">
              {disclaimer}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
