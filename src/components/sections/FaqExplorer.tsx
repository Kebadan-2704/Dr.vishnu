'use client';

import React, { useMemo, useState } from 'react';
import { Accordion } from 'radix-ui';
import { ChevronDown, Search } from 'lucide-react';
import { clinicFaqs, dentalGlossary } from '@/content/faq/faqs';
import { useLocale } from '@/hooks/use-locale';

export function FaqExplorer() {
  const { locale } = useLocale();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Appointments & Clinic',
    'Clinical Treatments',
    'Digital Technology',
    'Safety & Preparation',
  ];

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
      <div className="bg-white border border-[var(--hairline-light-strong)] rounded-[4px] p-5 md:p-6 space-y-4">
        <div className="relative">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#4E5955]"
            aria-hidden="true"
          />
          <label htmlFor="faq-search" className="sr-only">
            Search frequently asked patient questions
          </label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              locale === 'ta'
                ? 'கேள்விகளைத் தேடவும் (உதாரணம்: CBCT, வேர் சிகிச்சை, முகவரி)...'
                : 'Search questions (e.g., CBCT, root canal, appointment, Coimbatore)...'
            }
            className="w-full min-h-[48px] pl-11 pr-4 rounded-[4px] border border-[var(--hairline-light-strong)] bg-[#F5F3ED]/60 text-[#202523]"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter FAQ by topic">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[44px] px-4 py-2 text-sm font-medium rounded-[4px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#123D3A] text-white border-[#123D3A]'
                    : 'bg-[#F5F3ED] text-[#123D3A] border-[var(--hairline-light)] hover:bg-[#E1EAE6]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Radix Accessible Accordion */}
      {filteredFaqs.length === 0 ? (
        <div className="p-8 border border-[var(--hairline-light)] rounded-[4px] bg-white text-center text-[#4E5955]">
          No questions matched your search term. Try clearing the search filter or browsing the glossary below.
        </div>
      ) : (
        <Accordion.Root type="multiple" className="space-y-3">
          {filteredFaqs.map((item) => (
            <Accordion.Item
              key={item.id}
              value={item.id}
              className="border border-[var(--hairline-light-strong)] bg-white rounded-[4px] overflow-hidden"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-4 text-left font-medium text-[#123D3A] hover:bg-[#F5F3ED]/60 transition-colors cursor-pointer">
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-[#6B5836] mb-1">
                      {item.category}
                    </span>
                    <span className="text-base md:text-lg font-serif font-semibold">
                      {locale === 'ta' ? item.tamilQuestion : item.question}
                    </span>
                  </span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[#123D3A] transition-transform duration-300 group-data-[state=open]:rotate-180"
                    aria-hidden="true"
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="px-5 pb-5 pt-1 text-[15px] leading-relaxed text-[#202523] border-t border-[var(--hairline-light)]">
                <p>{locale === 'ta' ? item.tamilAnswer : item.answer}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      )}

      {/* Bilingual Dental Terminology Glossary */}
      <section aria-labelledby="glossary-heading" className="pt-8 border-t border-[var(--hairline-light-strong)]">
        <h2 id="glossary-heading" className="font-serif text-3xl text-[#123D3A] font-medium">
          Dental Terminology Guide (English &amp; தமிழ்)
        </h2>
        <p className="mt-2 text-sm text-[#4E5955] max-w-2xl">
          Plain-language explanations of anatomical and diagnostic terms commonly heard during dental consultations.
        </p>

        <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {dentalGlossary.map((entry) => (
            <div
              key={entry.term}
              className="border border-[var(--hairline-light)] bg-white p-5 rounded-[4px]"
            >
              <dt className="font-serif text-xl font-semibold text-[#123D3A]">
                {entry.term}
                <span className="mt-0.5 block font-sans text-sm font-medium text-[#6B5836]">
                  {entry.tamilTerm}
                </span>
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#202523]">
                {entry.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
