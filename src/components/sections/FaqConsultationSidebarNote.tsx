'use client';

import React from 'react';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { useLocale } from '@/hooks/use-locale';

export function FaqConsultationSidebarNote() {
  const { locale } = useLocale();

  if (locale === 'ta') {
    return (
      <>
        <MonoTelemetry className="text-[#6B5836]">
          ஆலோசனைக் குறிப்பு
        </MonoTelemetry>
        <p className="text-sm leading-relaxed text-[#4E5955]">
          இங்குள்ள பதில்கள் தமிழ் மற்றும் ஆங்கிலத்தில் பொதுவான வழிகாட்டுதலுக்காக மட்டுமே; நேரடிப் பல் பரிசோதனைக்கு மாற்றாகாது.
        </p>
      </>
    );
  }

  return (
    <>
      <MonoTelemetry className="text-[#6B5836]">
        CONSULTATION NOTE
      </MonoTelemetry>
      <p className="text-sm leading-relaxed text-[#4E5955]">
        All answers provide general clinical orientation in English and Tamil and do not replace an in-person dental examination.
      </p>
    </>
  );
}
