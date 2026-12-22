'use client';

import React from 'react';
import { useLocale } from '@/hooks/use-locale';
import type { SiteDictionary } from '@/content/i18n/translations';

type StringKey = {
  [K in keyof SiteDictionary]: SiteDictionary[K] extends string ? K : never;
}[keyof SiteDictionary];

export function LocalizedText({ k }: { readonly k: StringKey }) {
  const { dict } = useLocale();
  return <>{dict[k]}</>;
}
