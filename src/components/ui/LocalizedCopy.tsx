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

export function LocalizedClinicAddress({
  address,
}: {
  readonly address: {
    readonly line1: string;
    readonly area: string;
    readonly landmark: string;
    readonly city: string;
    readonly state: string;
    readonly country: string;
  };
}) {
  const { locale } = useLocale();

  if (locale === 'ta') {
    return (
      <address className="mt-1 not-italic text-sm leading-relaxed text-[#16202C]">
        28, கௌலி பிரவுன் ரோடு, ஆர்.எஸ். புரம்
        <br />
        குமரன் மருத்துவமனை அருகில், கோயம்புத்தூர்
        <br />
        தமிழ்நாடு, இந்தியா
      </address>
    );
  }

  return (
    <address className="mt-1 not-italic text-sm leading-relaxed text-[#16202C]">
      {address.line1}, {address.area}
      <br />
      {address.landmark}, {address.city}
      <br />
      {address.state}, {address.country}
    </address>
  );
}
