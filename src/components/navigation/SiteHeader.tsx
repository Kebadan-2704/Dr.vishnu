'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dialog } from 'radix-ui';
import { m } from 'motion/react';
import { ArrowUpRight, Globe, Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { featureFlags } from '@/config/features';
import { useLocale } from '@/hooks/use-locale';
import { SapphireGoldBackdrop } from '@/components/three/SapphireGoldBackdrop';
import {
  MagneticControl,
  ScrollProgressRail,
} from '@/components/motion/MotionPrimitives';
import { MOTION_SPRINGS } from '@/lib/motion/tokens';

interface SiteHeaderProps {
  readonly clinicPhone?: string | null;
}

export function SiteHeader({ clinicPhone = null }: SiteHeaderProps) {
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
    siteConfig.primaryNav[2]!, // Family Legacy
    siteConfig.primaryNav[3]!, // Bellie Dental
    siteConfig.primaryNav[4]!, // Gallery
  ];

  const clinicalLinks = [
    siteConfig.secondaryNav[2]!, // FAQ
    siteConfig.primaryNav[5]!, // Contact
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-t-2 border-t-[#B89352] transition-colors duration-300 ${
        scrolled
          ? 'bg-[#FFFFFF]/96 border-b border-[var(--hairline-light-strong)] shadow-[0_8px_28px_-16px_rgba(8,20,35,0.12)] backdrop-blur-xl'
          : 'bg-[#FCFBF8]/95 border-b border-[#D8D0C2] backdrop-blur-md'
      }`}
    >
      <div className="editorial-container flex h-[72px] items-center justify-between gap-4">
        {/* Architectural Brand Signature */}
        <Link
          href="/"
          className="group inline-flex flex-col py-1 min-h-[44px] justify-center shrink-0"
        >
          <span className="font-serif text-[1.45rem] md:text-[1.72rem] font-semibold tracking-[-0.02em] text-[#0D1E33] leading-none whitespace-nowrap">
            {locale === 'ta' ? 'மருத்துவர் விஷ்ணு' : siteConfig.shortBrand}
          </span>
          <span className="mt-1 text-[11px] font-medium tracking-[0.04em] text-[#7A5B28] leading-none whitespace-nowrap">
            {locale === 'ta' ? 'பெல்லி டென்டல் கிளினிக்' : 'Bellie Dental Clinic'}
          </span>
          <span className="sr-only">
            {locale === 'ta' ? ' — முகப்புப் பக்கம்' : ' — Home'}
          </span>
        </Link>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          {siteConfig.primaryNav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className={`relative min-h-[44px] whitespace-nowrap inline-flex items-center font-medium transition-colors ${
                  locale === 'ta'
                    ? 'px-2.5 text-[13px] xl:px-3 xl:text-[14px]'
                    : 'px-3 text-[14.5px] xl:px-3.5'
                } ${
                  active
                    ? 'text-[#0D1E33] font-semibold'
                    : 'text-[#4B5866] hover:text-[#0D1E33]'
                }`}
              >
                <span>{item.label[locale]}</span>
                {active && (
                  <m.span
                    layoutId="header-active-rule"
                    transition={MOTION_SPRINGS.indicator}
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1.5 h-[1.5px] bg-[#B89352]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Bilingual Switch + Sharp Architectural Booking / Call Control */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {featureFlags.enableTamilLocalization && (
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={
                locale === 'en'
                  ? 'தமிழ் — Switch interface language to Tamil'
                  : 'English — Switch interface language to English'
              }
              className="min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-xs sm:text-sm font-medium text-[#0D1E33] hover:border-[#0D1E33] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5 text-[#7A5B28]" aria-hidden="true" />
              <span>{locale === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>
          )}

          {clinicPhone ? (
            <MagneticControl className="hidden sm:inline-block" strength={4}>
              <a
                href={`tel:${clinicPhone.replace(/\s+/g, '')}`}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-5 rounded-[3px] border border-[#B89352]/45 shadow-[inset_0_1px_0_rgba(232,204,150,0.22)] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5 text-[#E8CC96]" aria-hidden="true" />
                <span>{clinicPhone}</span>
              </a>
            </MagneticControl>
          ) : (
            pathname !== '/appointment' && (
              <MagneticControl className="hidden sm:inline-block" strength={4}>
                <Link
                  href="/appointment"
                  prefetch={false}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-5 rounded-[3px] border border-[#B89352]/45 shadow-[inset_0_1px_0_rgba(232,204,150,0.22)] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors whitespace-nowrap"
                >
                  <span>{dict.appointmentCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E8CC96]" aria-hidden="true" />
                </Link>
              </MagneticControl>
            )
          )}

          {/* Editorial Navigation Drawer (Mobile / Tablet) */}
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-[#0D1E33] hover:border-[#0D1E33] transition-colors cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-[#081423]/65 backdrop-blur-xs" />
              <Dialog.Content
                data-lenis-prevent
                aria-describedby={undefined}
                className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-[#081423] text-[#F8F8F6] border-l border-[var(--hairline-dark-strong)] flex flex-col p-5 overflow-y-auto overflow-x-hidden focus:outline-none"
              >
                <SapphireGoldBackdrop mode="svg" tone="abyss" intensity="subtle" />
                <div className="relative z-10 flex items-center justify-between border-b border-[var(--hairline-dark)] pb-3">
                  <div>
                    <Dialog.Title className="font-serif text-2xl font-medium text-white leading-none">
                      {locale === 'ta' ? 'மருத்துவர் விஷ்ணு' : siteConfig.shortBrand}
                    </Dialog.Title>
                    <p className="mt-1.5 text-xs text-[#E8CC96]">
                      {locale === 'ta'
                        ? 'கோவை · 1960-கள் முதல்'
                        : 'Coimbatore · Est. late 1960s'}
                    </p>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[var(--hairline-dark-strong)] bg-[#0F233A] text-white hover:border-[#E8CC96] cursor-pointer"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav aria-label="Mobile navigation" className="relative z-10 mt-4 space-y-4">
                  <div>
                    <p className="pb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8CC96]">
                      {locale === 'ta' ? '01 · அறிமுகம்' : '01 · Practice & Heritage'}
                    </p>
                    <div className="divide-y divide-[var(--hairline-dark)] border-y border-[var(--hairline-dark)]">
                      {practiceLinks.map((item, idx) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            prefetch={false}
                            onClick={() => setMobileOpen(false)}
                            className={`min-h-[44px] py-1.5 flex items-center justify-between text-[15px] transition-colors ${
                              active
                                ? 'text-[#E8CC96] font-semibold'
                                : 'text-[#F8F8F6] hover:text-[#E8CC96]'
                            }`}
                          >
                            <span className="font-serif text-[17px] leading-none">{item.label[locale]}</span>
                            <span className="font-mono text-[11px] text-[#E8CC96]/80">
                              0{idx + 1}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="pb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8CC96]">
                      {locale === 'ta' ? '02 · கிளினிக் & வருகை' : '02 · Clinic & Visits'}
                    </p>
                    <div className="divide-y divide-[var(--hairline-dark)] border-y border-[var(--hairline-dark)]">
                      {clinicalLinks.map((item, idx) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            prefetch={false}
                            onClick={() => setMobileOpen(false)}
                            className={`min-h-[44px] py-1.5 flex items-center justify-between text-[15px] transition-colors ${
                              active
                                ? 'text-[#E8CC96] font-semibold'
                                : 'text-[#F8F8F6] hover:text-[#E8CC96]'
                            }`}
                          >
                            <span className="font-serif text-[17px] leading-none">{item.label[locale]}</span>
                            <span className="font-mono text-[11px] text-[#E8CC96]/80">
                              {String(idx + 6).padStart(2, '0')}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </nav>

                <div className="relative z-10 mt-auto pt-4 border-t border-[var(--hairline-dark)] space-y-2">
                  <Link
                    href="/appointment"
                    prefetch={false}
                    onClick={() => setMobileOpen(false)}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-[3px] bg-white text-[#081423] font-semibold hover:bg-[#EFECE5] transition-colors"
                  >
                    <span>{dict.appointmentCta}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#7A5B28]" aria-hidden="true" />
                  </Link>
                  <p className="text-xs leading-snug text-[#CBD5E1]">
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
