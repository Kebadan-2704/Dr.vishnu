'use client';

import React, { useMemo, useState } from 'react';
import { Accordion } from 'radix-ui';
import { ChevronDown, Search } from 'lucide-react';
import { clinicFaqs, dentalGlossary } from '@/content/faq/faqs';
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
      {/* Deterministic Searchable FAQ Bar */}
      <div className="border-y border-[var(--hairline-light-strong)] bg-[#FAF8F3] py-5 px-4 sm:px-6 space-y-4">
        <div className="relative">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4E5955]"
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
                : 'Search FAQ (e.g., CBCT, root canal)...'
            }
            className="w-full min-h-[48px] pl-10 pr-4 rounded-[4px] border border-[var(--hairline-light-strong)] bg-white text-sm sm:text-base text-[#202523]"
          />
        </div>

        {/* Wrapping responsive chip bar so labels never clip mid-word on 320px/390px viewports */}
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
                className={`min-h-[42px] sm:min-h-[44px] px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-medium rounded-[2px] border whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#123D3A] text-white border-[#123D3A]'
                    : 'bg-white text-[#123D3A] border-[var(--hairline-light-strong)] hover:bg-[#E1EAE6]'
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
        <div className="p-8 border border-[var(--hairline-light)] rounded-[2px] bg-[#FAF8F3] text-center text-[#4E5955]">
          {locale === 'ta'
            ? 'உங்கள் தேடலுக்குப் பொருந்தும் கேள்விகள் இல்லை. தேடலை அழித்துப் பார்க்கவும் அல்லது கீழேயுள்ள சொற்களஞ்சியத்தைப் படிக்கவும்.'
            : 'No questions matched your search term. Try clearing the search filter or browsing the glossary below.'}
        </div>
      ) : (
        <Accordion.Root
          type="multiple"
          className="divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]"
        >
          {filteredFaqs.map((item, idx) => {
            const catMeta = categoryMap.get(item.category);
            return (
              <Accordion.Item key={item.id} value={item.id} className="bg-transparent">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full min-h-[60px] items-center justify-between gap-4 py-5 px-2 text-left font-medium text-[#123D3A] hover:bg-[#FAF8F3] transition-colors cursor-pointer">
                    <span className="space-y-1">
                      <span className="flex items-center gap-2.5 text-xs uppercase tracking-wider text-[#6B5836]">
                        <MonoTelemetry className="text-[#4E5955]">
                          0{idx + 1}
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
                      className="h-5 w-5 shrink-0 text-[#123D3A] transition-transform duration-300 group-data-[state=open]:rotate-180"
                      aria-hidden="true"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="px-2 pb-6 pt-1 text-[15px] leading-relaxed text-[#202523] max-w-[65ch]">
                  <p>{locale === 'ta' ? item.tamilAnswer : item.answer}</p>
                </Accordion.Content>
              </Accordion.Item>
            );
          })}
        </Accordion.Root>
      )}

      {/* Bilingual Dental Terminology Glossary */}
      <section aria-labelledby="glossary-heading" className="pt-8 border-t border-[var(--hairline-light-strong)]">
        <MonoTelemetry className="text-[#6B5836]">
          {locale === 'ta' ? 'தமிழ் & ஆங்கில மருத்துவச் சொற்கள்' : 'BILINGUAL TERMINOLOGY'}
        </MonoTelemetry>
        <h2 id="glossary-heading" className="mt-1 font-serif text-3xl text-[#123D3A] font-medium">
          {locale === 'ta'
            ? 'பல் மருத்துவச் சொற்களஞ்சியம் (தமிழ் & English)'
            : 'Dental Terminology Guide (English & தமிழ்)'}
        </h2>
        <p className="mt-2 text-sm text-[#4E5955] max-w-2xl">
          {locale === 'ta'
            ? 'மருத்துவ ஆலோசனையின்போது பயன்படுத்தப்படும் பொதுவான பல் உடற்கூறியல் மற்றும் பரிசோதனைச் சொற்களின் எளிய விளக்கம்.'
            : 'Plain-language explanations of anatomical and diagnostic terms commonly heard during dental consultations.'}
        </p>

        <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-[var(--hairline-light)] border-y border-[var(--hairline-light)]">
          {dentalGlossary.map((entry) => (
            <div key={entry.term} className="py-5">
              <dt className="font-serif text-xl font-semibold text-[#123D3A]">
                {locale === 'ta' ? entry.tamilTerm : entry.term}
                <span className="mt-0.5 block font-sans text-sm font-medium text-[#6B5836]">
                  {locale === 'ta' ? entry.term : entry.tamilTerm}
                </span>
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#202523]">
                {locale === 'ta' ? entry.tamilDefinition : entry.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
