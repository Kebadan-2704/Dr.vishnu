'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { MaskedFrameReveal } from '@/components/motion/MotionPrimitives';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { GoldFiligreeRule, OrnatePhotoFrame } from '@/components/ui/OrnateDecor';
import { useLocale } from '@/hooks/use-locale';
import {
  drVishnuBiography,
  fivePhilosophyPrinciples,
} from '@/content/biography/dr-vishnu';

interface AboutContentProps {
  readonly workingName: string;
  readonly profession: string;
  readonly clinicalFocusAreas: readonly string[];
  readonly portraitSrc: string | null;
}

const BIO_SECTIONS_TA: Record<
  string,
  { readonly heading: string; readonly paragraphs: readonly string[] }
> = {
  'journey-rooted-in-care': {
    heading: 'அக்கறையில் வேரூன்றிய மருத்துவப் பயணம்',
    paragraphs: [
      'மருத்துவர் விஷ்ணுவின் தொழில்முறை பயணம் மருத்துவத் துல்லியம், நோயாளர்களுடனான கனிவான உரையாடல் மற்றும் தொடர் கற்றல் ஆகியவற்றை அடிப்படையாகக் கொண்டது.',
      'சென்னையில் இளநிலை மற்றும் பல் பாதுகாப்பு, வேர் சிகிச்சை ஆகியவற்றில் முதுநிலை சிறப்புப் பயிற்சி பெற்ற பிறகு, சென்னையின் பல கிளினிக்குகளில் சிறப்பு வேர் சிகிச்சை ஆலோசகராகப் பணியாற்றினார்.',
      'சிக்கலான வேர் சிகிச்சைகளில் இயற்கைப் பல்லைப் பாதுகாக்கும் ஆழ்ந்த அனுபவத்துடன், இன்று கோவையில் வேர் சிகிச்சை, பல் பாதுகாப்பு, இம்பிளான்ட் மற்றும் டிஜிட்டல் சிகிச்சைகளில் கவனம் செலுத்துகிறார்.',
    ],
  },
  'carrying-forward-a-legacy': {
    heading: 'ஐந்து தசாப்தப் பாரம்பரியத்தைத் தொடர்தல்',
    paragraphs: [
      'சென்னையில் பெற்ற மருத்துவ அனுபவத்திற்குப் பிறகு, கோவை ஆர்.எஸ். புரத்தில் உள்ள பெல்லி டென்டல் கிளினிக்கில் தனது மருத்துவப் பணியைத் தொடங்கினார்.',
      '1960-களின் பிற்பகுதியில் டாக்டர் கேப்டன் ஆர். பெல்லி அவர்களால் நிறுவப்பட்ட இக்கிளினிக்கின் உயரிய நெறிமுறைகளைப் போற்றி, நவீன வசதிகளுடன் நோயாளர் சேவையைத் தொடர்ந்து மேம்படுத்துகிறார்.',
    ],
  },
  'commitment-to-digital-dentistry': {
    heading: 'நவீன டிஜிட்டல் பல் மருத்துவம்',
    paragraphs: [
      'நவீன தொழில்நுட்பம் மருத்துவரின் நேரடிப் பரிசோதனைக்குத் துணைபுரியும் கருவியே தவிர, மருத்துவத் தீர்மானத்திற்கு மாற்றல்ல என்பது இவரது கொள்கை.',
      'மருத்துவத் தேவை உள்ளபோது மட்டுமே 3D CBCT ஸ்கேன், டிஜிட்டல் ஸ்கேனர் மற்றும் வழிகாட்டப்பட்ட திட்டமிடலைப் பயன்படுத்தி நோயாளர்களுக்குத் தெளிவான விளக்கம் அளிக்கிறார்.',
    ],
  },
  'patient-care-as-a-priority': {
    heading: 'நோயாளர் நலனுக்கே முன்னுரிமை',
    paragraphs: [
      'ஒவ்வொரு ஆலோசனையிலும் அவசரமற்ற, தெளிவான உரையாடலுக்கு முதலிடம் அளிக்கப்படுகிறது. சிகிச்சையின் தேவைகளையும் மாற்று வழிகளையும் புரிந்த பிறகே நோயாளர் முடிவெடுக்க வேண்டும்.',
      'கடுமையான கருவி கிருமி நீக்க முறைகள், தனிப்பட்ட சிகிச்சைத் திட்டம் மற்றும் தொடர் பராமரிப்பு ஆகியவை கிளினிக்கின் அன்றாட ஒழுங்காகும்.',
    ],
  },
  'generations-of-medical-values': {
    heading: 'தலைமுறைகளாகத் தொடரும் மருத்துவ அறம்',
    paragraphs: [
      'மருத்துவர் கே. என். செங்கோட்டையனின் பேரனாகவும், மருத்துவர் கே. எஸ். ஸ்ரீதரின் மகனாகவும் மருத்துவக் குடும்பப் பின்னணியில் வளர்ந்தவர்.',
      'மனிதநேயம், பொறுப்புணர்வு மற்றும் நோயாளர்கள் மீது காட்டும் மரியாதை ஆகியவை இவரது சிகிச்சையில் இயல்பாகப் பிரதிபலிக்கின்றன.',
    ],
  },
  'perfection-is-a-journey': {
    heading: 'நிறைவை நோக்கிய தொடர் பயணம்',
    paragraphs: [
      'மருத்துவச் சிறப்பை அடைவது ஒரே நாள் இலக்கல்ல; நோயாளர்களின் நம்பிக்கையோடும் மருத்துவக் குழுவினரின் ஒத்துழைப்போடும் நாள்தோறும் மெருகேறும் பயணம்.',
    ],
  },
};

const FOCUS_AREAS_TA: Record<string, string> = {
  'Root canal treatment': 'வேர் சிகிச்சை',
  Endodontics: 'எண்டோடான்டிக்ஸ்',
  'Conservative dentistry': 'பல் பாதுகாப்பு சிகிச்சை',
  'Restorative dentistry': 'சீரமைப்பு மருத்துவம்',
  'Dental implants': 'பல் இம்பிளான்ட்',
  'Digital dentistry': 'டிஜிட்டல் பல் மருத்துவம்',
  'Guided implant surgery': 'வழிகாட்டப்பட்ட இம்பிளான்ட்',
  'Tooth preservation': 'இயற்கைப் பல் பாதுகாப்பு',
  'Precision treatment planning': 'துல்லிய சிகிச்சைத் திட்டம்',
};

export function AboutContent({
  workingName,
  profession,
  clinicalFocusAreas,
  portraitSrc,
}: AboutContentProps) {
  const { locale, dict } = useLocale();

  return (
    <section className="editorial-section">
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Right/Primary Editorial Biography — FIRST on mobile for immediate reading */}
        <div className="order-1 lg:order-2 lg:col-span-8 space-y-12">
          <div className="divide-y divide-[var(--hairline-light-strong)] border-t border-[var(--hairline-light-strong)]">
            {drVishnuBiography.sections.map((section, idx) => {
              const taSec = BIO_SECTIONS_TA[section.id];
              return (
                <article key={section.id} className="py-8 sm:py-10 space-y-4">
                  <div className="flex items-baseline gap-3.5">
                    <MonoTelemetry className="text-[#7A5B28]">
                      0{idx + 1}
                    </MonoTelemetry>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#0D1E33] font-medium">
                      {locale === 'ta' && taSec ? taSec.heading : section.heading}
                    </h2>
                  </div>
                  <div className="space-y-4 text-[17px] leading-[1.68] text-[#16202C] prose-measure">
                    {(locale === 'ta' && taSec
                      ? taSec.paragraphs
                      : section.paragraphs
                    ).map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="border-t border-[var(--hairline-light-strong)] pt-10 space-y-6">
            <GoldFiligreeRule label={locale === 'ta' ? 'மருத்துவப் பணி காட்சிகள்' : 'AT WORK IN R.S. PURAM'} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-2">
              <MaskedFrameReveal>
                <figure className="space-y-2.5">
                  <OrnatePhotoFrame>
                    <div className="atelier-plate aspect-[2/3]">
                      <Image
                        src="/images/doctor/dr-vishnu-focused.webp"
                        alt="Dr. Vishnu seated in magnifying surgical loupes at Bellie Dental Clinic"
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 26vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </OrnatePhotoFrame>
                  <figcaption className="text-xs text-[#4B5866]">
                    {locale === 'ta'
                      ? 'உருப்பெருக்கி லூப் மூலம் அமைதியான பரிசோதனை.'
                      : 'Calm magnified clinical concentration inside Bellie Dental Clinic.'}
                  </figcaption>
                </figure>
              </MaskedFrameReveal>
              <MaskedFrameReveal>
                <figure className="space-y-2.5">
                  <OrnatePhotoFrame>
                    <div className="atelier-plate aspect-[2/3]">
                      <Image
                        src="/images/doctor/dr-vishnu-examination.webp"
                        alt="Dr. Vishnu conducting gentle coaxial illuminated chairside examination"
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 26vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </OrnatePhotoFrame>
                  <figcaption className="text-xs text-[#4B5866]">
                    {locale === 'ta'
                      ? 'நேரடி ஒளி அமைப்பில் கனிவான பல் ஆய்வு.'
                      : 'Illuminated chairside tooth evaluation tailored for patient comfort.'}
                  </figcaption>
                </figure>
              </MaskedFrameReveal>
            </div>
          </div>

          <div className="border-t border-[var(--hairline-light-strong)] pt-10 space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
                {locale === 'ta' ? 'மருத்துவ நெறிமுறைகள்' : 'Core clinical ethos'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0D1E33] font-medium">
                {locale === 'ta'
                  ? 'சிகிச்சையின் ஐந்து அடிப்படைக் கோட்பாடுகள்'
                  : 'Five Core Principles of Care'}
              </h2>
            </div>
            <ul className="divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)] text-sm text-[#16202C]">
              {fivePhilosophyPrinciples.map((item) => (
                <li key={item.step} className="py-5 flex gap-4 items-baseline">
                  <MonoTelemetry className="text-[#7A5B28] shrink-0">
                    {item.step}
                  </MonoTelemetry>
                  <span>
                    <strong className="text-[#0D1E33] font-serif text-xl font-medium mr-2">
                      {locale === 'ta' ? item.tamilTitle : item.title}
                    </strong>
                    {locale === 'ta' ? item.tamilDescription : item.description}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap gap-4">
              <Link
                href="/journey"
                prefetch={false}
                className="min-h-[46px] px-6 py-2.5 inline-flex items-center gap-2 rounded-[3px] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors"
              >
                <span>
                  {locale === 'ta'
                    ? 'தொழில்முறை காலவரிசையைப் பார்க்க'
                    : 'View professional timeline'}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
              </Link>
              <Link
                href="/legacy"
                prefetch={false}
                className="editorial-link min-h-[44px] px-2 text-sm font-semibold text-[#0D1E33]"
              >
                {locale === 'ta'
                  ? 'குடும்ப மருத்துவ மரபு'
                  : 'Read family medical legacy'}
              </Link>
            </div>
          </div>
        </div>

        {/* Left Sticky Sidebar — Edge-sharp Portrait Plate FIRST + Architectural Profile Ledger */}
        <aside className="order-2 lg:order-1 lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {portraitSrc && (
            <MaskedFrameReveal>
              <OrnatePhotoFrame className="max-w-[348px] mx-auto lg:mx-0">
                <div className="atelier-plate aspect-[2/3] w-full" data-cursor="Portrait">
                  <Image
                    src={portraitSrc}
                    alt="Dr. Vishnu, Dental Surgeon at Bellie Dental Clinic, R.S. Puram, Coimbatore"
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 340px, 340px"
                    className="object-cover object-top"
                  />
                </div>
              </OrnatePhotoFrame>
            </MaskedFrameReveal>
          )}

          <div className="border-t border-[var(--hairline-light-strong)] pt-5 space-y-5">
            <div className="flex items-baseline justify-between border-b border-[var(--hairline-light)] pb-3">
              <h2 className="font-serif text-2xl text-[#0D1E33] font-medium">
                {locale === 'ta' ? 'மருத்துவர் சுருக்கம்' : 'Practice Profile'}
              </h2>
              <MonoTelemetry className="text-[#7A5B28]">R.S. Puram</MonoTelemetry>
            </div>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold tracking-[0.03em] text-[#7A5B28]">
                  {locale === 'ta' ? 'பெயர் & பணி' : 'Name & Role'}
                </dt>
                <dd className="mt-0.5 text-[#16202C] font-medium">
                  {locale === 'ta'
                    ? 'மருத்துவர் விஷ்ணு — பல் அறுவை சிகிச்சை நிபுணர்'
                    : `${workingName} — ${profession}`}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.03em] text-[#7A5B28]">
                  {locale === 'ta' ? 'மருத்துவமனை' : 'Clinical Practice'}
                </dt>
                <dd className="mt-0.5 text-[#16202C]">
                  {locale === 'ta'
                    ? 'பெல்லி டென்டல் கிளினிக், ஆர்.எஸ். புரம், கோவை'
                    : 'Bellie Dental Clinic, R.S. Puram, Coimbatore'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.03em] text-[#7A5B28]">
                  {locale === 'ta'
                    ? 'சிறப்புக் கவனத் துறைகள்'
                    : 'Areas of Clinical Interest'}
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {clinicalFocusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-2.5 py-1 text-xs rounded-[2px] bg-[#EFECE5] border border-[var(--hairline-light)] text-[#0D1E33]"
                    >
                      {locale === 'ta' ? FOCUS_AREAS_TA[area] ?? area : area}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-[var(--hairline-light)] space-y-3">
              <Link
                href="/appointment"
                prefetch={false}
                className="w-full min-h-[46px] px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-[3px] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors"
              >
                <span>{dict.contactAppointmentCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
              </Link>
              <p className="text-xs text-[#4B5866] leading-relaxed">
                {locale === 'ta'
                  ? 'கோவை ஆர்.எஸ். புரம் பெல்லி டென்டல் கிளினிக்கில் மருத்துவர் விஷ்ணுவுடன் இணைந்து தயாரிக்கப்பட்ட மருத்துவ அறிமுகம்.'
                  : drVishnuBiography.editorialDisclaimer}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
