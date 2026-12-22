'use client';

import React, { useEffect, useRef } from 'react';
import type { TimelineMilestone } from '@/config/doctor';
import { useLocale } from '@/hooks/use-locale';

interface HeritageTimelineSectionProps {
  readonly milestones: readonly TimelineMilestone[];
}

export function HeritageTimelineSection({
  milestones,
}: HeritageTimelineSectionProps) {
  const { dict } = useLocale();
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 1024
    ) {
      return;
    }

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    let active = true;
    let revertFn: (() => void) | undefined;

    const initScrollTrigger = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (!active || !sectionRef.current || !progressRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        if (progressRef.current && sectionRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 65%',
                end: 'bottom 75%',
                scrub: 0.4,
              },
            }
          );
        }
      }, sectionRef);

      revertFn = () => ctx.revert();
    };

    if (typeof IntersectionObserver === 'undefined') {
      void initScrollTrigger();
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            void initScrollTrigger();
          }
        },
        { rootMargin: '320px' }
      );
      observer.observe(sectionEl);
      return () => {
        active = false;
        observer.disconnect();
        revertFn?.();
      };
    }

    return () => {
      active = false;
      revertFn?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="heritage-timeline-heading"
      className="editorial-section border-b border-[var(--hairline-light)] bg-[#F5F3ED]"
    >
      <div className="editorial-container">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
            {dict.timelineEyebrow}
          </p>
          <h2
            id="heritage-timeline-heading"
            className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.12] text-[#123D3A]"
          >
            {dict.timelineHeadline}
          </h2>
          <p className="text-base text-[#4E5955]">
            A verified milestone outline reflecting family medical values, clinical training, and Bellie Dental Clinic’s ongoing evolution. Incomplete historical years remain unnumbered until archival verification.
          </p>
        </div>

        {/* Desktop Staggered Editorial Spine (lg+) */}
        <div className="hidden lg:block relative">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[var(--hairline-light)]"
          />
          <div
            ref={progressRef}
            aria-hidden="true"
            className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#B49A70] origin-top"
          />

          <ol className="space-y-10">
            {milestones.map((item, idx) => {
              const leftSide = idx % 2 === 0;
              return (
                <li
                  key={item.id}
                  className="grid grid-cols-12 items-start gap-8 relative"
                >
                  <div
                    className={
                      leftSide
                        ? 'col-span-5 text-right pr-4'
                        : 'col-span-5 col-start-8 pl-4'
                    }
                  >
                    <div className="border border-[var(--hairline-light)] bg-white p-6 rounded-[4px] text-left">
                      <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                        {item.periodLabel}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl text-[#123D3A] font-medium">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#202523]">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-7 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[#123D3A] bg-[#F5F3ED]"
                  />
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile Chronological Spine (< lg) */}
        <ol className="lg:hidden relative border-l border-[#B49A70] pl-6 space-y-6">
          {milestones.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-[#123D3A] bg-[#F5F3ED]"
              />
              <div className="border border-[var(--hairline-light)] bg-white p-5 rounded-[4px]">
                <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                  {item.periodLabel}
                </p>
                <h3 className="mt-1 font-serif text-xl text-[#123D3A] font-medium">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#202523]">
                  {item.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
