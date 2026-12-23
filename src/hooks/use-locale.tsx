'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';
import type { SupportedLocale } from '@/types/governance';
import { translations, type SiteDictionary } from '@/content/i18n/translations';

interface LocaleContextValue {
  readonly locale: SupportedLocale;
  readonly setLocale: (next: SupportedLocale) => void;
  readonly toggleLocale: () => void;
  readonly dict: SiteDictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const STORAGE_KEY = 'dr-vishnu-locale-v1';
const LOCALE_EVENT = 'dr-vishnu-locale-change';

const ROUTE_TITLES: Record<string, { readonly en: string; readonly ta: string }> = {
  '/': {
    en: 'Dr. Vishnu | Bellie Dental Clinic, Coimbatore — The Art of Precision',
    ta: 'மருத்துவர் விஷ்ணு | பெல்லி டென்டல் கிளினிக், கோவை',
  },
  '/about': {
    en: 'About Dr. Vishnu | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'மருத்துவர் விஷ்ணு பற்றி | பெல்லி டென்டல் கிளினிக்',
  },
  '/journey': {
    en: 'Professional Journey | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'தொழில்முறை பயணம் | மருத்துவர் விஷ்ணு',
  },
  '/expertise': {
    en: 'Clinical Expertise | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'மருத்துவத் துறைகள் | மருத்துவர் விஷ்ணு',
  },
  '/technology': {
    en: 'Digital Dentistry & Technology | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'டிஜிட்டல் பல் மருத்துவம் | பெல்லி டென்டல் கிளினிக்',
  },
  '/bellie-dental': {
    en: 'Bellie Dental Clinic — History & Facilities | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'பெல்லி டென்டல் கிளினிக் வரலாறு | கோவை',
  },
  '/legacy': {
    en: 'Family Medical Legacy | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'குடும்ப மருத்துவ மரபு | மருத்துவர் விஷ்ணு',
  },
  '/gallery': {
    en: 'Professional & Clinic Gallery | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'கிளினிக் புகைப்படத் தொகுப்பு | பெல்லி டென்டல் கிளினிக்',
  },
  '/patient-resources': {
    en: 'Patient Resources & Education | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'நோயாளர் கல்வி வழிகாட்டி | பெல்லி டென்டல் கிளினிக்',
  },
  '/insights': {
    en: 'Patient Education Articles & Insights | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'பல் ஆரோக்கியக் கட்டுரைகள் | மருத்துவர் விஷ்ணு',
  },
  '/faq': {
    en: 'Frequently Asked Questions & Dental Glossary | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'அடிக்கடி கேட்கப்படும் கேள்விகள் | பெல்லி டென்டல் கிளினிக்',
  },
  '/appointment': {
    en: 'Appointment Inquiry | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'நேர முன்பதிவு கோரிக்கை | பெல்லி டென்டல் கிளினிக்',
  },
  '/contact': {
    en: 'Contact & Directions | Dr. Vishnu — Bellie Dental Clinic',
    ta: 'தொடர்பு & அமைவிடம் | பெல்லி டென்டல் கிளினிக்',
  },
};

function getStoredLocale(): SupportedLocale {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en';
  }
}

function subscribeLocale(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const handler = () => onStoreChange();
  window.addEventListener('storage', handler);
  window.addEventListener(LOCALE_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(LOCALE_EVENT, handler);
  };
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const locale = useSyncExternalStore<SupportedLocale>(
    subscribeLocale,
    getStoredLocale,
    () => 'en'
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = locale === 'ta' ? 'ta-IN' : 'en-IN';
    const mapped = ROUTE_TITLES[pathname];
    if (!mapped) return;

    const targetTitle = mapped[locale];
    if (document.title !== targetTitle) {
      document.title = targetTitle;
    }

    // Next.js App Router asynchronously reconciles SSR <title> after navigation/hydration;
    // keep the user's chosen language title synchronized if Next writes the default metadata title.
    const head = document.head;
    if (!head || typeof MutationObserver === 'undefined') return;

    const observer = new MutationObserver(() => {
      if (document.title !== targetTitle) {
        document.title = targetTitle;
      }
    });
    observer.observe(head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [locale, pathname]);

  const setLocale = useCallback((next: SupportedLocale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event(LOCALE_EVENT));
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'ta' : 'en');
  }, [locale, setLocale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      dict: translations[locale],
    }),
    [locale, setLocale, toggleLocale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return {
      locale: 'en',
      setLocale: () => undefined,
      toggleLocale: () => undefined,
      dict: translations.en,
    };
  }
  return ctx;
}
