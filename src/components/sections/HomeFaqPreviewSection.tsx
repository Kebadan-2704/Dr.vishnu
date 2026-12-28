'use client';

import React from 'react';
import Link from 'next/link';
import { Accordion } from 'radix-ui';
import { ChevronDown } from 'lucide-react';
import { clinicFaqs } from '@/content/faq/faqs';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

const TOP_HOME_FAQ_IDS = new Set([
  'confirming-appointment',
  'clinic-location',
  'root-canal-purpose',
  'cbct-every-patient',
]);

export function HomeFaqPreviewSection() {
  const { locale, dict } = useLocale();
  const curatedFaqs = clinicFaqs.filter((item) => TOP_HOME_FAQ_IDS.has(item.id));

  return (
    <section
      aria-labelledby="home-faq-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#F8F8F6]"
    >
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
              {dict.homeFaqEyebrow}
            </p>
            <KineticHeading
              as="h2"
              id="home-faq-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.06] text-[#0D1E33]"
            >
              {dict.homeFaqHeadline}
            </KineticHeading>
          </div>

          <div className="border-l-2 border-[#B89352] pl-4 space-y-1.5">
            <p className="text-xs font-semibold tracking-[0.03em] text-[#7A5B28]">
              {locale === 'ta'
                ? 'தமிழ் & ஆங்கில வழிகாட்டுதல்'
                : 'Transparent guidance in English & Tamil'}
            </p>
            <p className="text-sm text-[#4B5866] leading-relaxed max-w-[42ch]">
              {locale === 'ta'
                ? 'சிகிச்சை விவரங்கள், கட்டண வெளிப்படைத்தன்மை மற்றும் ஆலோசனை நேரம் குறித்து நேரடியாகக் கேட்டுத் தெரிந்துகொள்ளலாம்.'
                : 'Every treatment plan, radiograph necessity, and fee question is explained openly before any care begins.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/faq"
              prefetch={false}
              className="min-h-[44px] px-5 py-2 inline-flex items-center rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-[#0D1E33] text-sm font-semibold hover:bg-[#0D1E33] hover:text-white transition-colors"
            >
              {dict.homeFaqAllCta}
            </Link>
            <Link
              href="/bellie-dental"
              prefetch={false}
              className="editorial-link min-h-[44px] px-2 text-sm font-semibold text-[#0D1E33]"
            >
              <span>{dict.homeFaqInsightsCta}</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Accordion.Root
            type="multiple"
            className="divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]"
          >
            {curatedFaqs.map((item, idx) => (
              <Accordion.Item key={item.id} value={item.id}>
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full min-h-[60px] items-center justify-between gap-4 py-4 px-1 text-left font-medium text-[#0D1E33] hover:text-[#1E3B5C] transition-colors cursor-pointer">
                    <span className="flex items-baseline gap-3.5">
                      <MonoTelemetry className="text-[#7A5B28] shrink-0">
                        0{idx + 1}
                      </MonoTelemetry>
                      <span className="font-serif text-lg sm:text-xl font-medium leading-snug">
                        {locale === 'ta' ? item.tamilQuestion : item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-[#0D1E33] transition-transform duration-300 group-data-[state=open]:rotate-180"
                      aria-hidden="true"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="pb-5 pt-1 pl-8 pr-4 text-[15px] leading-relaxed text-[#4B5866] max-w-[60ch]">
                  <p>{locale === 'ta' ? item.tamilAnswer : item.answer}</p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}
