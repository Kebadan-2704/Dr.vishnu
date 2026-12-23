'use client';

import React from 'react';
import { useLocale } from '@/hooks/use-locale';

interface AppointmentSchedulingNotesProps {
  readonly formattedAddress?: string;
  readonly workingHours: string | null;
  readonly phone: string | null;
}

export function AppointmentSchedulingNotes({
  formattedAddress,
  workingHours,
  phone,
}: AppointmentSchedulingNotesProps) {
  const { locale } = useLocale();

  if (locale === 'ta') {
    return (
      <div className="border border-[var(--hairline-light-strong)] bg-white rounded-[4px] p-6 space-y-4">
        <h2 className="font-serif text-2xl text-[#123D3A] font-medium">
          முக்கிய நேர முன்பதிவுக் குறிப்புகள்
        </h2>
        <ul className="space-y-3 text-sm leading-relaxed text-[#202523] list-disc pl-5">
          <li>
            <strong>நேரடி உறுதிப்படுத்தல்:</strong> இந்தக் கோரிக்கை படிவம் நேரடியாகக் கிளினிக் வரவேற்பறை உறுதி செய்த பின்னரே சந்திப்பு நேரத்தை இறுதி செய்யும்.
          </li>
          <li>
            <strong>கிளினிக் முகவரி:</strong> 28, கௌலி பிரவுன் ரோடு, ஆர்.எஸ். புரம், குமரன் மருத்துவமனை அருகில், கோயம்புத்தூர், தமிழ்நாடு.
          </li>
          <li>
            <strong>ஆலோசனை நேரம்:</strong>{' '}
            {workingHours
              ? workingHours
              : 'உறுதி செய்யப்பட்ட மருத்துவமனை நேரங்கள் வரவேற்பறை மூலம் தெரிவிக்கப்படும்.'}
          </li>
          <li>
            <strong>நேரடித் தொலைபேசி:</strong>{' '}
            {phone ? phone : 'அதிகாரப்பூர்வ தொலைபேசி & வாட்ஸ்அப் எண் சரிபார்ப்பில் உள்ளது.'}
          </li>
        </ul>
      </div>
    );
  }

  return (
    <div className="border border-[var(--hairline-light-strong)] bg-white rounded-[4px] p-6 space-y-4">
      <h2 className="font-serif text-2xl text-[#123D3A] font-medium">
        Important Scheduling Notes
      </h2>
      <ul className="space-y-3 text-sm leading-relaxed text-[#202523] list-disc pl-5">
        <li>
          <strong>No Instant Confirmation:</strong> Submitting this request never guarantees a fixed appointment slot until staff confirm directly with you.
        </li>
        <li>
          <strong>Clinic Address:</strong> {formattedAddress}
        </li>
        <li>
          <strong>Clinic Hours:</strong>{' '}
          {workingHours
            ? workingHours
            : 'Confirmed operating hours will appear directly once finalized with clinic reception.'}
        </li>
        <li>
          <strong>Direct Reception Line:</strong>{' '}
          {phone ? phone : 'Verified telephone & WhatsApp details coming soon.'}
        </li>
      </ul>
    </div>
  );
}
