'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dialog } from 'radix-ui';
import { m } from 'motion/react';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { featureFlags } from '@/config/features';
import { useLocale } from '@/hooks/use-locale';
import {
  MagneticControl,
  ScrollProgressRail,
} from '@/components/motion/MotionPrimitives';
import { MOTION_SPRINGS } from '@/lib/motion/tokens';

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, dict } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const practiceLinks = [
    siteConfig.primaryNav[0]!, // About
    siteConfig.primaryNav[1]!, // Journey
    siteConfig.secondaryNav[0]!, // Legacy
    siteConfig.primaryNav[4]!, // Bellie Dental
    siteConfig.secondaryNav[1]!, // Gallery
  ];

  const clinicalLinks = [
    siteConfig.primaryNav[2]!, // Expertise
    siteConfig.primaryNav[3]!, // Technology
    siteConfig.secondaryNav[2]!, // Patient Resources
    siteConfig.primaryNav[5]!, // Insights
    siteConfig.secondaryNav[3]!, // FAQ
    siteConfig.secondaryNav[4]!, // Contact
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F5F3ED]/96 border-b border-[var(--hairline-light)] shadow-[0_1px_14px_rgba(16,37,35,0.06)] backdrop-blur-md'
          : 'bg-[#F5F3ED]/92 border-b border-[var(--hairline-light)]'
      }`}
    >
      <div className="editorial-container flex h-20 items-center justify-between gap-3">
        {/* Left Wordmark — accessible name includes full visible brand tokens (WCAG 2.5.3) */}
        <Link
          href="/"
          className="group inline-flex flex-col py-1 min-h-[44px] justify-center shrink-0"
        >
          <span className="font-serif text-[1.45rem] md:text-[1.65rem] font-semibold tracking-tight text-[#123D3A] leading-none whitespace-nowrap">
            {locale === 'ta' ? 'மருத்துவர் விஷ்ணு' : siteConfig.shortBrand}
          </span>
          <span className="mt-1 font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-[#6B5836] leading-none whitespace-nowrap">
            {locale === 'ta' ? 'பெல்லி டென்டல் கிளினிக்' : 'Bellie Dental Clinic'}
          </span>
          <span className="sr-only">
            {locale === 'ta' ? ' — முகப்புப் பக்கம்' : ' — Home'}
          </span>
        </Link>

        {/* Primary Desktop Navigation — single-row architectural strip */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
        >
          {siteConfig.primaryNav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative min-h-[44px] whitespace-nowrap inline-flex items-center font-medium rounded-[2px] transition-colors ${
                  locale === 'ta'
                    ? 'px-2.5 text-[13px] xl:px-3 xl:text-[14px]'
                    : 'px-3 text-[15px] xl:px-3.5'
                } ${
                  active
                    ? 'text-[#123D3A]'
                    : 'text-[#202523] hover:text-[#123D3A] hover:bg-[#ECE8DD]/60'
                }`}
              >
                <span>{item.label[locale]}</span>
                {active && (
                  <m.span
                    layoutId="header-active-rule"
                    transition={MOTION_SPRINGS.indicator}
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-1.5 h-[2px] bg-[#B49A70]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Language Switcher + Appointment CTA + Editorial Drawer Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {featureFlags.enableTamilLocalization && (
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={
                locale === 'en'
                  ? 'தமிழ் — Switch interface language to Tamil'
                  : 'English — Switch interface language to English'
              }
              className="min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--hairline-light-strong)] bg-[#FAF8F3] text-xs sm:text-sm font-medium text-[#123D3A] hover:bg-[#E1EAE6] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="h-4 w-4 text-[#6B5836]" aria-hidden="true" />
              <span>{locale === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>
          )}

          {pathname !== '/appointment' && (
            <MagneticControl className="hidden sm:inline-block" strength={4}>
              <Link
                href="/appointment"
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 xl:px-5 rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors whitespace-nowrap"
              >
                <span>{dict.appointmentCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#DECAA6]" aria-hidden="true" />
              </Link>
            </MagneticControl>
          )}

          {/* Editorial Navigation Drawer (Mobile/Tablet) */}
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--hairline-light-strong)] bg-[#FAF8F3] text-[#123D3A] hover:bg-[#E1EAE6] transition-colors cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-[#102523]/60 backdrop-blur-xs" />
              <Dialog.Content
                data-lenis-prevent
                aria-describedby={undefined}
                className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-[#F5F3ED] text-[#202523] shadow-2xl border-l border-[var(--hairline-light-strong)] flex flex-col p-5 overflow-y-auto focus:outline-none"
              >
                <div className="flex items-center justify-between border-b border-[var(--hairline-light)] pb-3">
                  <div>
                    <Dialog.Title className="font-serif text-2xl font-semibold text-[#123D3A] leading-none">
                      {siteConfig.shortBrand}
                    </Dialog.Title>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B5836]">
                      Coimbatore · Est. Late 1960s
                    </p>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--hairline-light-strong)] bg-white text-[#123D3A] hover:bg-[#E1EAE6] cursor-pointer"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav aria-label="Mobile navigation" className="mt-4 space-y-5">
                  <div>
                    <p className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B5836]">
                      {locale === 'ta' ? '01 · அறிமுகம்' : '01 · Practice & Heritage'}
                    </p>
                    <div className="divide-y divide-[var(--hairline-light)] border-y border-[var(--hairline-light)]">
                      {practiceLinks.map((item, idx) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`min-h-[44px] px-2 py-2 flex items-center justify-between text-[15px] font-medium transition-colors ${
                              active
                                ? 'bg-[#123D3A] text-white'
                                : 'text-[#202523] hover:bg-[#ECE8DD]'
                            }`}
                          >
                            <span>{item.label[locale]}</span>
                            <span
                              className={`font-mono text-[11px] ${
                                active ? 'text-[#DECAA6]' : 'text-[#6B5836]'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B5836]">
                      {locale === 'ta' ? '02 · மருத்துவம் & கல்வி' : '02 · Clinical & Education'}
                    </p>
                    <div className="divide-y divide-[var(--hairline-light)] border-y border-[var(--hairline-light)]">
                      {clinicalLinks.map((item, idx) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`min-h-[44px] px-2 py-2 flex items-center justify-between text-[15px] font-medium transition-colors ${
                              active
                                ? 'bg-[#123D3A] text-white'
                                : 'text-[#202523] hover:bg-[#ECE8DD]'
                            }`}
                          >
                            <span>{item.label[locale]}</span>
                            <span
                              className={`font-mono text-[11px] ${
                                active ? 'text-[#DECAA6]' : 'text-[#6B5836]'
                              }`}
                            >
                              {String(idx + 6).padStart(2, '0')}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </nav>

                <div className="mt-auto pt-4 border-t border-[var(--hairline-light)] space-y-2.5">
                  <Link
                    href="/appointment"
                    onClick={() => setMobileOpen(false)}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#123D3A] text-white font-semibold hover:bg-[#0D2F2D]"
                  >
                    <span>{dict.appointmentCta}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
                  </Link>
                  <p className="text-xs leading-snug text-[#4E5955]">
                    {locale === 'ta'
                      ? 'பெல்லி டென்டல் கிளினிக் · 28, கௌலி பிரவுன் ரோடு, ஆர்.எஸ். புரம், கோவை'
                      : 'Bellie Dental Clinic · 28, Cowley Brown Road, R.S. Puram, Coimbatore'}
                  </p>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
      <ScrollProgressRail />
    </header>
  );
}
