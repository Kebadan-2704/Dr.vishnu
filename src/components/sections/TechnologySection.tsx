'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Tabs } from 'radix-ui';
import { DigitalScanVisualizer } from '@/components/medical/DigitalScanVisualizer';
import { CbctEducationalDiagram } from '@/components/medical/CbctEducationalDiagram';
import { clinicGovernanceRecord } from '@/config/clinic';
import { useLocale } from '@/hooks/use-locale';

export function TechnologySection() {
  const { dict } = useLocale();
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
              {dict.technologyEyebrow}
            </p>
            <h2
              id="technology-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.12] text-[#123D3A]"
            >
              {dict.technologyHeadline}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#202523]">
              {dict.technologyLead}
            </p>
          </div>
        </div>

        {/* Plain-Language Technology Selector synced with Visualizer Tab */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            className="lg:col-span-5 space-y-2"
            role="tablist"
            aria-label="Dental technologies"
          >
            {technologies.map((tech) => {
              const selected = activeTech === tech.id;
              return (
                <button
                  key={tech.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectTech(tech.id)}
                  className={`w-full text-left p-5 rounded-[4px] border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#123D3A] text-white border-[#123D3A]'
                      : 'bg-white text-[#202523] border-[var(--hairline-light)] hover:bg-[#F5F3ED]'
                  }`}
                >
                  <span className="block font-serif text-xl font-medium">
                    {tech.name}
                  </span>
                  <span
                    className={`mt-1.5 block text-sm leading-relaxed ${
                      selected ? 'text-[#C9D8D3]' : 'text-[#4E5955]'
                    }`}
                  >
                    {tech.plainDescription}
                  </span>
                  <span
                    className={`mt-2 block text-xs ${
                      selected ? 'text-[#DECAA6]' : 'text-[#6B5836]'
                    }`}
                  >
                    {tech.clinicalNeedNote}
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
                aria-label="Interactive technology visualizers"
                className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-[4px] border border-[var(--hairline-light)]"
              >
                <Tabs.Trigger
                  value="cbct"
                  className="min-h-[44px] px-4 py-2 text-sm font-medium rounded-[4px] data-[state=active]:bg-[#123D3A] data-[state=active]:text-white text-[#123D3A] cursor-pointer"
                >
                  3D CBCT Plane Diagram
                </Tabs.Trigger>
                <Tabs.Trigger
                  value="scan"
                  className="min-h-[44px] px-4 py-2 text-sm font-medium rounded-[4px] data-[state=active]:bg-[#123D3A] data-[state=active]:text-white text-[#123D3A] cursor-pointer"
                >
                  Intraoral Scan Experience
                </Tabs.Trigger>
              </Tabs.List>

              <Tabs.Content value="cbct">
                <CbctEducationalDiagram />
              </Tabs.Content>
              <Tabs.Content value="scan">
                <DigitalScanVisualizer />
              </Tabs.Content>
            </Tabs.Root>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#4E5955]">
                Actual clinic imaging equipment photographs &amp; model details pending upload.
              </p>
              <Link
                href="/technology"
                className="min-h-[44px] inline-flex items-center font-semibold text-sm text-[#123D3A] underline decoration-[#B49A70] underline-offset-4"
              >
                Explore full digital workflow guide
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
