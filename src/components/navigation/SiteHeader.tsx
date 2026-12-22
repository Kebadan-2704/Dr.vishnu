'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dialog } from 'radix-ui';
import { Globe, Menu, X } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { featureFlags } from '@/config/features';
import { useLocale } from '@/hooks/use-locale';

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

  const mobileNavLinks = [
    ...siteConfig.primaryNav,
    ...siteConfig.secondaryNav.filter((item) => item.href !== '/appointment'),
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F5F3ED]/98 border-b border-[var(--hairline-light)] shadow-[0_1px_12px_rgba(16,37,35,0.05)] backdrop-blur-sm'
          : 'bg-[#F5F3ED]/92 border-b border-transparent'
      }`}
    >
      <div className="editorial-container flex h-20 items-center justify-between gap-3">
        {/* Left Wordmark — Pure typographic identity until official emblem supplied */}
        <Link
          href="/"
          className="group inline-flex flex-col py-1 min-h-[44px] justify-center shrink-0"
          aria-label="Dr. Vishnu — Bellie Dental Clinic home"
        >
          <span className="font-serif text-[1.45rem] md:text-[1.6rem] font-semibold tracking-tight text-[#123D3A] leading-none whitespace-nowrap">
            {siteConfig.shortBrand}
          </span>
          <span className="mt-1 text-[11px] font-medium tracking-[0.12em] uppercase text-[#6B5836] leading-none whitespace-nowrap">
            Bellie Dental Clinic
          </span>
        </Link>

        {/* Primary Desktop Navigation — strict single-row layout */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
        >
          {siteConfig.primaryNav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`min-h-[44px] whitespace-nowrap inline-flex items-center font-medium rounded-[4px] transition-colors ${
                  locale === 'ta'
                    ? 'px-2.5 text-[13px] xl:px-3 xl:text-[14px]'
                    : 'px-3 text-[15px] xl:px-3.5'
                } ${
                  active
                    ? 'text-[#123D3A] bg-[#E1EAE6]/70 underline decoration-[#B49A70] decoration-2 underline-offset-8'
                    : 'text-[#202523] hover:text-[#123D3A] hover:bg-[#ECE8DD]/70'
                }`}
              >
                {item.label[locale]}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Language Switcher + Appointment CTA + Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {featureFlags.enableTamilLocalization && (
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={
                locale === 'en'
                  ? 'Switch interface language to Tamil'
                  : 'Switch interface language to English'
              }
              className="min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--hairline-light-strong)] bg-white/80 text-xs sm:text-sm font-medium text-[#123D3A] hover:bg-[#E1EAE6] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="h-4 w-4 text-[#6B5836]" aria-hidden="true" />
              <span>{locale === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>
          )}

          <Link
            href="/appointment"
            className="hidden sm:inline-flex min-h-[44px] items-center justify-center px-4 xl:px-5 rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors whitespace-nowrap"
          >
            {dict.appointmentCta}
          </Link>

          {/* Mobile Menu using Radix Dialog for full accessible focus management */}
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--hairline-light-strong)] bg-white text-[#123D3A] hover:bg-[#E1EAE6] transition-colors cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-[#102523]/55 backdrop-blur-xs" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-[#F5F3ED] text-[#202523] shadow-2xl border-l border-[var(--hairline-light-strong)] flex flex-col p-4 sm:p-5 overflow-y-auto focus:outline-none"
              >
                <div className="flex items-center justify-between border-b border-[var(--hairline-light)] pb-2.5">
                  <Dialog.Title className="font-serif text-2xl font-semibold text-[#123D3A]">
                    {siteConfig.shortBrand}
                  </Dialog.Title>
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

                <nav aria-label="Mobile navigation" className="mt-2.5 flex flex-col">
                  {mobileNavLinks.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`min-h-[44px] px-3 py-1.5 flex items-center justify-between rounded-[4px] text-[15px] font-medium transition-colors ${
                          active
                            ? 'bg-[#123D3A] text-white'
                            : 'text-[#202523] hover:bg-[#ECE8DD]'
                        }`}
                      >
                        <span>{item.label[locale]}</span>
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-auto pt-3 border-t border-[var(--hairline-light)] space-y-2">
                  <Link
                    href="/appointment"
                    onClick={() => setMobileOpen(false)}
                    className="w-full min-h-[46px] inline-flex items-center justify-center rounded-[4px] bg-[#123D3A] text-white font-semibold hover:bg-[#0D2F2D]"
                  >
                    {dict.appointmentCta}
                  </Link>
                  <p className="text-xs leading-snug text-[#4E5955]">
                    Bellie Dental Clinic · 28, Cowley Brown Road, R.S. Puram, Coimbatore
                  </p>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
