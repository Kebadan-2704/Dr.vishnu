'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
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

// Authoritative English titles come strictly from each route's server `metadata` export.
// Only localized Tamil overrides are mapped client-side when switching to `ta`.
const TAMIL_ROUTE_TITLES: Record<string, string> = {
  '/': 'மருத்துவர் விஷ்ணு · பெல்லி டென்டல், கோவை',
  '/about': 'மருத்துவர் விஷ்ணு பற்றி | பெல்லி டென்டல் கிளினிக்',
  '/journey': 'தொழில்முறை பயணம் | மருத்துவர் விஷ்ணு',
  '/bellie-dental': 'பெல்லி டென்டல் கிளினிக் வரலாறு | கோவை',
  '/legacy': 'குடும்ப மருத்துவ மரபு | மருத்துவர் விஷ்ணு',
  '/gallery': 'கிளினிக் புகைப்படத் தொகுப்பு | பெல்லி டென்டல் கிளினிக்',
  '/faq': 'அடிக்கடி கேட்கப்படும் கேள்விகள் | பெல்லி டென்டல் கிளினிக்',
  '/appointment': 'நேர முன்பதிவு கோரிக்கை | பெல்லி டென்டல் கிளினிக்',
  '/contact': 'தொடர்பு & அமைவிடம் | பெல்லி டென்டல் கிளினிக்',
  '/privacy': 'தனியுரிமைக் கொள்கை | பெல்லி டென்டல் கிளினிக்',
  '/medical-disclaimer': 'மருத்துவ பொறுப்புத் துறப்பு | பெல்லி டென்டல் கிளினிக்',
  '/accessibility': 'அணுகல்தன்மை அறிக்கை | பெல்லி டென்டல் கிளினிக்',
};

function resolveTamilTitle(pathname: string | null): string | null {
  if (!pathname) return null;
  return TAMIL_ROUTE_TITLES[pathname] ?? null;
}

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
  const serverTitlesByPath = useRef<Map<string, string>>(new Map());
  const locale = useSyncExternalStore<SupportedLocale>(
    subscribeLocale,
    getStoredLocale,
    () => 'en'
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = locale === 'ta' ? 'ta-IN' : 'en-IN';
    const routeKey = pathname || '/';
    const tamilTitle = resolveTamilTitle(pathname);

    if (locale === 'en') {
      const savedEnglishTitle = serverTitlesByPath.current.get(routeKey);
      if (savedEnglishTitle && document.title !== savedEnglishTitle) {
        document.title = savedEnglishTitle;
      } else if (!savedEnglishTitle && document.title && document.title !== tamilTitle) {
        serverTitlesByPath.current.set(routeKey, document.title);
      }
      return;
    }

    if (!tamilTitle) return;

    if (document.title && document.title !== tamilTitle) {
      serverTitlesByPath.current.set(routeKey, document.title);
      document.title = tamilTitle;
    }

    const head = document.head;
    if (!head || typeof MutationObserver === 'undefined') return;

    const observer = new MutationObserver(() => {
      if (document.title && document.title !== tamilTitle) {
        serverTitlesByPath.current.set(routeKey, document.title);
        document.title = tamilTitle;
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
