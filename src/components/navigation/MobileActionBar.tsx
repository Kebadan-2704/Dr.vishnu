'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarCheck, MapPin, Phone } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';

interface MobileActionBarProps {
  readonly clinicPhone: string | null;
  readonly directionsUrl: string | null;
}

function subscribeWindowScroll(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  window.addEventListener('scroll', callback, { passive: true });
  return () => window.removeEventListener('scroll', callback);
}

function getScrolledPastHero(): boolean {
  if (typeof window === 'undefined') return false;
  return window.scrollY > 240;
}

/**
 * Sticky thumb-reachable call / book + directions dock on narrow mobile viewports.
 * On the homepage, activates cleanly once scrolled past the hero CTAs
 * so duplicate primary CTA chrome never collides above the fold on 320px screens.
 */
export function MobileActionBar({
  clinicPhone,
  directionsUrl,
}: MobileActionBarProps) {
  const pathname = usePathname();
  const { dict } = useLocale();
  const scrolledPastHero = useSyncExternalStore(
    subscribeWindowScroll,
    getScrolledPastHero,
    () => false
  );

  if (pathname === '/appointment') {
    return null;
  }

  if (pathname === '/' && !scrolledPastHero) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Quick clinic actions"
      className="sm:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[var(--hairline-light-strong)] bg-[#F8F8F6]/96 backdrop-blur-lg px-3 py-2 shadow-[0_-6px_24px_-8px_rgba(8,20,35,0.14)]"
    >
      <div className="flex items-center gap-2">
        {clinicPhone ? (
          <a
            href={`tel:${clinicPhone.replace(/\s+/g, '')}`}
            className="flex-1 min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 rounded-[3px] bg-[#0D1E33] text-white text-sm font-semibold whitespace-nowrap"
          >
            <Phone className="h-4 w-4 text-[#E8CC96] shrink-0" aria-hidden="true" />
            <span>{dict.heroCallCta}</span>
          </a>
        ) : (
          <Link
            href="/appointment"
            prefetch={false}
            className="flex-1 min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 rounded-[3px] bg-[#0D1E33] text-white text-sm font-semibold whitespace-nowrap"
          >
            <CalendarCheck className="h-4 w-4 text-[#E8CC96] shrink-0" aria-hidden="true" />
            <span>{dict.appointmentCta}</span>
          </Link>
        )}

        {directionsUrl && (
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-3.5 inline-flex items-center justify-center gap-1.5 rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-[#0D1E33] text-xs font-semibold shrink-0 whitespace-nowrap"
          >
            <MapPin className="h-4 w-4 text-[#7A5C29] shrink-0" aria-hidden="true" />
            <span>{dict.mobileDirectionsLabel}</span>
          </a>
        )}
      </div>
    </div>
  );
}
