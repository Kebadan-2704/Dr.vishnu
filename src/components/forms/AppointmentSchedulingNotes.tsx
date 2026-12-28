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
      <div className="space-y-5">
        <div className="bg-[#EFECE5] border border-[var(--hairline-light-strong)] rounded-[2px] p-6 space-y-4">
          <h2 className="font-serif text-2xl text-[#0D1E33] font-medium">
            முக்கிய நேர முன்பதிவுக் குறிப்புகள்
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-[#16202C] list-disc pl-5">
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
                : 'காலை மற்றும் மாலை ஆலோசனை அமர்வுகளுக்கான நேரத்தை வரவேற்பறை ஒருங்கிணைக்கும்.'}
            </li>
            <li>
              <strong>நேரடித் தொலைபேசி:</strong>{' '}
              {phone ? (
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="font-semibold text-[#0D1E33] underline underline-offset-4"
                >
                  {phone}
                </a>
              ) : (
                'இப்பக்கத்தில் உங்கள் எண்ணைப் பதிவு செய்தால் கிளினிக் வரவேற்பறை உங்களை விரைவில் அழைக்கும்.'
              )}
            </li>
          </ul>
        </div>

        <div className="bg-white border border-[var(--hairline-light-strong)] rounded-[2px] p-6 space-y-3">
          <h3 className="font-serif text-xl text-[#0D1E33] font-medium">
            முதல் வருகை &amp; வெளிப்படையான விளக்கம்
          </h3>
          <ul className="space-y-2.5 text-sm leading-relaxed text-[#4B5866] list-disc pl-5">
            <li>
              பரிசோதனைக்குப் பிறகு, சிகிச்சையின் தேவைகள் மற்றும் செலவு மதிப்பீடு குறித்த தெளிவான விளக்கம் முன்னரே வழங்கப்படும்.
            </li>
            <li>
              மூத்த குடிமக்கள் மற்றும் குடும்பத்தினர் ஆலோசனை அறையில் உடனிருக்கலாம்; முந்தைய எக்ஸ்-ரே மற்றும் மருந்துப் பட்டியலைக் கொண்டுவரலாம்.
            </li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="bg-[#EFECE5] border border-[var(--hairline-light-strong)] rounded-[2px] p-6 space-y-4">
        <h2 className="font-serif text-2xl text-[#0D1E33] font-medium">
          Important Scheduling Notes
        </h2>
        <ul className="space-y-3 text-sm leading-relaxed text-[#16202C] list-disc pl-5">
          <li>
            <strong>Direct Reception Confirmation:</strong> Submitting this request records your callback preference; clinic reception confirms the exact slot directly with you.
          </li>
          <li>
            <strong>Clinic Address:</strong> {formattedAddress}
          </li>
          <li>
            <strong>Consultation Sessions:</strong>{' '}
            {workingHours
              ? workingHours
              : 'Clinic reception coordinates convenient morning or evening consultation timings directly when confirming your visit.'}
          </li>
          <li>
            <strong>Direct Assistance:</strong>{' '}
            {phone ? (
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="font-semibold text-[#0D1E33] underline underline-offset-4"
              >
                Call {phone}
              </a>
            ) : (
              'Share your 10-digit number here for callback coordination or visit Bellie Dental Clinic directly near Kumaran Hospital.'
            )}
          </li>
        </ul>
      </div>

      <div className="bg-white border border-[var(--hairline-light-strong)] rounded-[2px] p-6 space-y-3">
        <h3 className="font-serif text-xl text-[#0D1E33] font-medium">
          Consultation Clarity &amp; Visitor Comfort
        </h3>
        <ul className="space-y-2.5 text-sm leading-relaxed text-[#4B5866] list-disc pl-5">
          <li>
            Dr. Vishnu reviews clinical findings, alternatives, and transparent procedure estimates clearly before any treatment begins.
          </li>
          <li>
            Senior visitors are welcome with family companions; bringing existing medication lists or prior dental radiographs saves time during evaluation.
          </li>
        </ul>
      </div>
    </div>
  );
}
