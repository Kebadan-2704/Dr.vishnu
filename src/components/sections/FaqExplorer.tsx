'use client';

import React, { useMemo, useState } from 'react';
import { Accordion } from 'radix-ui';
import { ChevronDown, Search } from 'lucide-react';
import { clinicFaqs } from '@/content/faq/faqs';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

const CATEGORY_OPTIONS = [
  { id: 'All', en: 'All Topics', ta: 'அனைத்தும்' },
  { id: 'Appointments & Clinic', en: 'Appointments', ta: 'சந்திப்பு & கிளினிக்' },
  { id: 'Clinical Treatments', en: 'Treatments', ta: 'சிகிச்சைகள்' },
  { id: 'Digital Technology', en: 'Digital Tools', ta: 'டிஜிட்டல் கருவிகள்' },
  { id: 'Safety & Preparation', en: 'Preparation', ta: 'பாதுகாப்பு & தயாரிப்பு' },
] as const;

export function FaqExplorer() {
  const { locale } = useLocale();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categoryMap = useMemo(
    () =>
      new Map<string, { en: string; ta: string }>(
        CATEGORY_OPTIONS.map((c) => [c.id, { en: c.en, ta: c.ta }])
      ),
    []
  );

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clinicFaqs.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.tamilQuestion.toLowerCase().includes(q) ||
        item.tamilAnswer.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory]);

  return (
    <div className="space-y-12">
      {/* Crisp Architectural Search & Filter Header */}
      <div className="border-y border-[var(--hairline-light-strong)] py-6 space-y-4">
        <div className="relative">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5866]"
            aria-hidden="true"
          />
          <label htmlFor="faq-search" className="sr-only">
            {locale === 'ta'
              ? 'அடிக்கடி கேட்கப்படும் கேள்விகளில் தேடவும்'
              : 'Search frequently asked patient questions'}
          </label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              locale === 'ta'
                ? 'கேள்விகளைத் தேடுங்கள் (CBCT, வேர் சிகிச்சை)...'
                : 'Search clinic FAQ (e.g., CBCT, location, root canal)...'
            }
            className="w-full min-h-[48px] pl-10 pr-4 rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-sm sm:text-base text-[#16202C]"
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label={locale === 'ta' ? 'தலைப்பு வாரியாக வடிகட்டவும்' : 'Filter FAQ by topic'}
        >
          {CATEGORY_OPTIONS.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-[3px] border whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0D1E33] text-white border-[#0D1E33]'
                    : 'bg-[#EFECE5] text-[#0D1E33] border-[var(--hairline-light)] hover:border-[#0D1E33]'
                }`}
              >
                {locale === 'ta' ? cat.ta : cat.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Radix Accessible Accordion */}
      {filteredFaqs.length === 0 ? (
        <div className="p-8 border border-[var(--hairline-light-strong)] bg-[#EFECE5] text-center text-[#4B5866]">
          {locale === 'ta'
            ? 'உங்கள் தேடலுக்குப் பொருந்தும் கேள்விகள் இல்லை. தேடலை அழித்துவிட்டுப் பார்க்கவும்.'
            : 'No questions matched your search term. Try clearing the search filter above.'}
        </div>
      ) : (
        <section aria-labelledby="faq-list-heading">
          <h2 id="faq-list-heading" className="sr-only">
            {locale === 'ta' ? 'கேள்விகளும் பதில்களும்' : 'Clinic Questions and Answers'}
          </h2>
          <Accordion.Root
            type="multiple"
            className="divide-y divide-[var(--hairline-light-strong)] border-b border-[var(--hairline-light-strong)]"
          >
            {filteredFaqs.map((item, idx) => {
              const catMeta = categoryMap.get(item.category);
              return (
                <Accordion.Item key={item.id} value={item.id}>
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full min-h-[64px] items-center justify-between gap-4 py-5 px-1 text-left font-medium text-[#0D1E33] hover:text-[#1E3B5C] transition-colors cursor-pointer">
                      <span className="space-y-1">
                        <span className="flex items-center gap-2.5 text-xs font-semibold text-[#7A5B28]">
                          <MonoTelemetry className="text-[#4B5866]">
                            {String(idx + 1).padStart(2, '0')}
                          </MonoTelemetry>
                          <span>
                            {locale === 'ta'
                              ? catMeta?.ta ?? item.category
                              : item.category}
                          </span>
                        </span>
                        <span className="block text-lg md:text-xl font-serif font-medium leading-snug">
                          {locale === 'ta' ? item.tamilQuestion : item.question}
                        </span>
                      </span>
                      <ChevronDown
                        className="h-5 w-5 shrink-0 text-[#0D1E33] transition-transform duration-300 group-data-[state=open]:rotate-180"
                        aria-hidden="true"
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="pb-6 pt-1 pl-1 pr-6 text-[15px] leading-relaxed text-[#16202C] max-w-[64ch]">
                    <p>{locale === 'ta' ? item.tamilAnswer : item.answer}</p>
                  </Accordion.Content>
                </Accordion.Item>
              );
            })}
          </Accordion.Root>
        </section>
      )}
    </div>
  );
}
