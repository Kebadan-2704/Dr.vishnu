'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { FamilyMemberRecord } from '@/config/doctor';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

interface FamilyLegacySectionProps {
  readonly members: readonly FamilyMemberRecord[];
}

export function FamilyLegacySection({ members }: FamilyLegacySectionProps) {
  const { locale, dict } = useLocale();

  return (
    <section
      aria-labelledby="family-legacy-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#ECE8DD]/65"
    >
      <div className="editorial-container space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--hairline-light-strong)] pb-7">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <MonoTelemetry className="text-[#6B5836]">07</MonoTelemetry>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                {dict.legacyEyebrow}
              </p>
            </div>
            <KineticHeading
              as="h2"
              id="family-legacy-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.09] text-[#123D3A]"
            >
              {dict.legacyHeadline}
            </KineticHeading>
          </div>
          <Link
            href="/legacy"
            className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold hover:bg-[#123D3A] hover:text-white transition-colors self-start md:self-auto"
          >
            <span>{dict.legacyCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Hairline-divided 3-generation architectural column spread */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[var(--hairline-light-strong)]">
          {members.map((member, idx) => (
            <article
              key={member.id}
              className={`flex flex-col justify-between ${
                idx === 0
                  ? 'md:pr-8'
                  : idx === 1
                  ? 'md:px-8 border-t md:border-t-0 pt-6 md:pt-0 border-[var(--hairline-light)]'
                  : 'md:pl-8 border-t md:border-t-0 pt-6 md:pt-0 border-[var(--hairline-light)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                    {locale === 'ta'
                      ? `${member.tamilGenerationLabel} · ${member.tamilRelation}`
                      : `${member.generationLabel} · ${member.relation}`}
                  </p>
                  <MonoTelemetry className="text-[#4E5955]">
                    GEN 0{idx + 1}
                  </MonoTelemetry>
                </div>
                <h3 className="mt-2.5 font-serif text-2xl md:text-3xl text-[#123D3A] font-medium">
                  {locale === 'ta' ? member.tamilName : member.name}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[#202523]">
                  {locale === 'ta' ? member.tamilSummary : member.summary}
                </p>
              </div>
              <p className="mt-6 pt-3 border-t border-[var(--hairline-light)] font-mono text-[11px] uppercase tracking-[0.08em] text-[#4E5955]">
                {member.permissionToPublishPortrait
                  ? dict.legacyPortraitPublished
                  : dict.legacyPortraitCurated}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
