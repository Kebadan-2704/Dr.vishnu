import React from 'react';
import Link from 'next/link';
import type { FamilyMemberRecord } from '@/config/doctor';
import { LocalizedText } from '@/components/ui/LocalizedCopy';

interface FamilyLegacySectionProps {
  readonly members: readonly FamilyMemberRecord[];
}

export function FamilyLegacySection({ members }: FamilyLegacySectionProps) {
  return (
    <section
      aria-labelledby="family-legacy-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#ECE8DD]/65"
    >
      <div className="editorial-container space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
              <LocalizedText k="legacyEyebrow" />
            </p>
            <h2
              id="family-legacy-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.12] text-[#123D3A]"
            >
              <LocalizedText k="legacyHeadline" />
            </h2>
          </div>
          <Link
            href="/legacy"
            className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold hover:bg-[#123D3A] hover:text-white transition-colors self-start md:self-auto"
          >
            Read family heritage tribute
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {members.map((member) => (
            <article
              key={member.id}
              className="border border-[var(--hairline-light-strong)] bg-white p-6 md:p-8 rounded-[4px] flex flex-col justify-between"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                  {member.generationLabel} · {member.relation}
                </p>
                <h3 className="mt-2 font-serif text-2xl md:text-3xl text-[#123D3A] font-medium">
                  {member.name}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[#202523]">
                  {member.summary}
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-[var(--hairline-light)] text-xs text-[#4E5955]">
                {member.permissionToPublishPortrait
                  ? 'Family archive portrait published with permission.'
                  : 'Archival portrait & expanded biography pending explicit family consent.'}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
