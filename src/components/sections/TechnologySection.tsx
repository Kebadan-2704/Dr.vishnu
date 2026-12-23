'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Tabs } from 'radix-ui';
import { m } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { DigitalScanVisualizer } from '@/components/medical/DigitalScanVisualizer';
import { CbctEducationalDiagram } from '@/components/medical/CbctEducationalDiagram';
import { clinicGovernanceRecord } from '@/config/clinic';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { MOTION_SPRINGS } from '@/lib/motion/tokens';
import { useLocale } from '@/hooks/use-locale';

export function TechnologySection() {
  const { locale, dict } = useLocale();
  const technologies = clinicGovernanceRecord.technologies.value;
  const [activeTech, setActiveTech] = useState<string>(technologies[0]!.id);
  const [vizTab, setVizTab] = useState<'cbct' | 'scan'>('cbct');

  const handleSelectTech = (id: string) => {
    setActiveTech(id);
    if (id === 'intraoral-scanning' || id === 'digital-planning') {
      setVizTab('scan');
    } else if (id === 'cbct' || id === 'guided-surgery') {
      setVizTab('cbct');
    }
  };

  return (
    <section
      aria-labelledby="technology-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#ECE8DD]/45"
    >
      <div className="editorial-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[var(--hairline-light)] pb-7">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <MonoTelemetry className="text-[#6B5836]">03</MonoTelemetry>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                {dict.technologyEyebrow}
              </p>
            </div>
            <KineticHeading
              as="h2"
              id="technology-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.09] text-[#123D3A]"
            >
              {dict.technologyHeadline}
            </KineticHeading>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#202523]">
              {dict.technologyLead}
            </p>
          </div>
        </div>

        {/* Hairline-ruled Specification Ledger synced with Diagnostic Visualizers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div
            className="lg:col-span-5 divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]"
            role="tablist"
            aria-label={locale === 'ta' ? 'பல் மருத்துவத் தொழில்நுட்பங்கள்' : 'Dental technologies'}
          >
            {technologies.map((tech, idx) => {
              const selected = activeTech === tech.id;
              return (
                <button
                  key={tech.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectTech(tech.id)}
                  className={`relative w-full text-left p-5 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#123D3A] text-white'
                      : 'bg-transparent text-[#202523] hover:bg-[#FAF8F3]'
                  }`}
                >
                  {selected && (
                    <m.span
                      layoutId="tech-active-marker"
                      transition={MOTION_SPRINGS.indicator}
                      aria-hidden="true"
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#B49A70]"
                    />
                  )}
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif text-xl font-medium">
                      {locale === 'ta' ? tech.tamilName : tech.name}
                    </span>
                    <MonoTelemetry
                      className={selected ? 'text-[#DECAA6]' : 'text-[#6B5836]'}
                    >
                      0{idx + 1}
                    </MonoTelemetry>
                  </div>
                  <span
                    className={`mt-1.5 block text-sm leading-relaxed ${
                      selected ? 'text-[#C9D8D3]' : 'text-[#4E5955]'
                    }`}
                  >
                    {locale === 'ta' ? tech.tamilPlainDescription : tech.plainDescription}
                  </span>
                  <span
                    className={`mt-2 block text-xs ${
                      selected ? 'text-[#DECAA6]' : 'text-[#6B5836]'
                    }`}
                  >
                    {locale === 'ta' ? tech.tamilClinicalNeedNote : tech.clinicalNeedNote}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Tabs.Root
              value={vizTab}
              onValueChange={(val) => setVizTab(val === 'scan' ? 'scan' : 'cbct')}
              className="space-y-4"
            >
              <Tabs.List
                aria-label={locale === 'ta' ? 'தொழில்நுட்ப வரைபடங்கள்' : 'Interactive technology visualizers'}
                className="inline-flex flex-wrap gap-1.5 bg-[#FAF8F3] p-1.5 rounded-[4px] border border-[var(--hairline-light-strong)]"
              >
                <Tabs.Trigger
                  value="cbct"
                  className="min-h-[44px] px-4 py-2 text-sm font-medium rounded-[2px] data-[state=active]:bg-[#123D3A] data-[state=active]:text-white text-[#123D3A] cursor-pointer transition-colors"
                >
                  {dict.technologyTabCbct}
                </Tabs.Trigger>
                <Tabs.Trigger
                  value="scan"
                  className="min-h-[44px] px-4 py-2 text-sm font-medium rounded-[2px] data-[state=active]:bg-[#123D3A] data-[state=active]:text-white text-[#123D3A] cursor-pointer transition-colors"
                >
                  {dict.technologyTabScan}
                </Tabs.Trigger>
              </Tabs.List>

              <Tabs.Content value="cbct">
                <CbctEducationalDiagram />
              </Tabs.Content>
              <Tabs.Content value="scan">
                <DigitalScanVisualizer />
              </Tabs.Content>
            </Tabs.Root>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[var(--hairline-light)]">
              <p className="text-xs text-[#4E5955]">
                {dict.technologyFootnote}
              </p>
              <Link
                href="/technology"
                className="editorial-link min-h-[44px] text-sm font-semibold text-[#123D3A]"
              >
                <span>{dict.technologyGuideLink}</span>
                <ArrowUpRight className="h-4 w-4 text-[#6B5836]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
