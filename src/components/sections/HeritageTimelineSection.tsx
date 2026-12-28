'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import type { TimelineMilestone } from '@/config/doctor';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { OrnatePhotoFrame } from '@/components/ui/OrnateDecor';
import { useLocale } from '@/hooks/use-locale';

const LazyGsapTimelineSpine = dynamic(
  () =>
    import('@/components/motion/GsapTimelineSpine').then(
      (mod) => mod.GsapTimelineSpine
    ),
  { ssr: false }
);

interface HeritageTimelineSectionProps {
  readonly milestones: readonly TimelineMilestone[];
  readonly showSectionIndex?: boolean;
}

export function HeritageTimelineSection({
  milestones,
  showSectionIndex = true,
}: HeritageTimelineSectionProps) {
  const { locale, dict } = useLocale();
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [enableSpineAnimation, setEnableSpineAnimation] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 1024
    ) {
      return;
    }

    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setEnableSpineAnimation(true);
        }
      },
      { rootMargin: '160px' }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="heritage-timeline-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#F8F8F6]"
    >
      {enableSpineAnimation && (
        <LazyGsapTimelineSpine
          sectionRef={sectionRef}
          progressRef={progressRef}
        />
      )}

      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Index Anchor */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="flex items-center gap-3">
              <MonoTelemetry className="text-[#7A5C29]">
                {showSectionIndex ? '04' : 'CHRONICLE'}
              </MonoTelemetry>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#7A5C29]">
                {dict.timelineEyebrow}
              </p>
            </div>
            <KineticHeading
              as="h2"
              id="heritage-timeline-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.09] text-[#0F2744]"
            >
              {dict.timelineHeadline}
            </KineticHeading>
            <p className="text-base leading-relaxed text-[#4E5D6E]">
              {dict.timelineSubtitle}
            </p>
            <p className="pt-2 border-t border-[var(--hairline-light)] text-xs text-[#4E5D6E] leading-relaxed">
              {dict.timelineDateNote}
            </p>
            <OrnatePhotoFrame className="max-w-[270px] mt-4 hidden lg:block">
              <div className="atelier-plate aspect-[2/3] w-full">
                <Image
                  src="/images/doctor/dr-vishnu-examination.webp"
                  alt="Dr. Vishnu performing focused dental work inside Bellie Dental Clinic"
                  fill
                  loading="lazy"
                  sizes="270px"
                  className="object-cover object-top"
                />
              </div>
            </OrnatePhotoFrame>
          </div>

          {/* Right Architectural Chronicle with Subpixel-Centered Vertical Spine */}
          <div className="lg:col-span-8 relative pl-7 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[15px] -translate-x-1/2 top-2 bottom-2 w-px bg-[var(--hairline-light)]"
            />
            <div
              ref={progressRef}
              aria-hidden="true"
              className="hidden lg:block absolute left-[11px] sm:left-[15px] -translate-x-1/2 top-2 bottom-2 w-[2px] bg-[#B89352] origin-top"
            />

            <ol className="divide-y divide-[var(--hairline-light)] border-y border-[var(--hairline-light)]">
              {milestones.map((item, idx) => (
                <li
                  key={item.id}
                  className="relative py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[17px] sm:-left-[25px] -translate-x-1/2 top-7 h-2.5 w-2.5 rounded-full border-[1.5px] border-[#0D1E33] bg-[#F8F8F6]"
                  />

                  <div className="md:col-span-4 flex items-center gap-2.5">
                    <MonoTelemetry className="text-[#7A5C29]">
                      {String(idx + 1).padStart(2, '0')}
                    </MonoTelemetry>
                    <span className="text-xs uppercase tracking-[0.12em] font-semibold text-[#7A5C29]">
                      {locale === 'ta' ? item.tamilPeriodLabel : item.periodLabel}
                    </span>
                  </div>

                  <div className="md:col-span-8 space-y-1.5">
                    <h3 className="font-serif text-2xl text-[#0D1E33] font-medium">
                      {locale === 'ta' ? item.tamilTitle : item.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#16202C]">
                      {locale === 'ta' ? item.tamilSummary : item.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
