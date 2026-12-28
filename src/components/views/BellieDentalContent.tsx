'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { bellieDentalHistory } from '@/content/clinic/bellie-dental';
import { MaskedFrameReveal } from '@/components/motion/MotionPrimitives';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { GoldFiligreeRule, OrnatePhotoFrame } from '@/components/ui/OrnateDecor';
import { useLocale } from '@/hooks/use-locale';

interface BellieDentalContentProps {
  readonly founder: string | null;
  readonly establishedEra: string | null;
  readonly heritageSpan: string | null;
  readonly addressFormatted: string | undefined;
  readonly directionsUrl: string | null;
}

const OVERVIEW_TA = [
  '1960-களின் பிற்பகுதியில் டாக்டர் கேப்டன் ஆர். பெல்லி அவர்களால் நிறுவப்பட்ட பெல்லி டென்டல் கிளினிக், ஐந்து தசாப்தங்களுக்கும் மேலாக ஆர்.எஸ். புரம் மற்றும் கோவை மக்களுக்கு நம்பிக்கையான பல் மருத்துவ சேவை வழங்கி வருகிறது.',
  'வணிக ரீதியான விளம்பரங்களைத் தாண்டி, தலைமுறைகளாகத் தொடரும் நிலையான மருத்துவ அறநெறி இக்கிளினிக்கின் தனிச்சிறப்பாகும்.',
  'இந்தப் பாரம்பரியத்தைத் தொடர்ந்து, மருத்துவர் விஷ்ணு தேவைக்கேற்ற 3D CBCT பரிசோதனை, டிஜிட்டல் ஸ்கேனர் மற்றும் வழிகாட்டப்பட்ட திட்டமிடலைத் தெளிவான விளக்கம் மற்றும் இயற்கைப் பல் பாதுகாப்புடன் இணைத்துச் செயல்படுத்துகிறார்.',
];

export function BellieDentalContent({
  founder,
  establishedEra,
  heritageSpan,
  addressFormatted,
  directionsUrl,
}: BellieDentalContentProps) {
  const { locale, dict } = useLocale();

  return (
    <section className="editorial-section">
      <div className="editorial-container space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5 text-[17px] leading-[1.68] text-[#16202C] prose-measure">
            <p className="text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
              {locale === 'ta'
                ? 'கோவையில் ஐந்து தசாப்த சேவை'
                : 'Five decades in Coimbatore'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0D1E33] font-medium leading-[1.08]">
              {locale === 'ta'
                ? 'கோயம்புத்தூரின் நம்பிக்கையான பல் மருத்துவ இல்லம்'
                : 'An Enduring Coimbatore Institution'}
            </h2>
            {(locale === 'ta'
              ? OVERVIEW_TA
              : bellieDentalHistory.overviewParagraphs
            ).map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <aside className="lg:col-span-5 bg-[#EFECE5] border border-[var(--hairline-light-strong)] rounded-[2px] p-6 md:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-[var(--hairline-light-strong)] pb-3">
              <h3 className="font-serif text-2xl text-[#0D1E33] font-medium">
                {locale === 'ta' ? 'கிளினிக் விவரங்கள்' : 'Clinic Information'}
              </h3>
              <MonoTelemetry className="text-[#7A5B28]">
                {locale === 'ta' ? 'பாரம்பரியம்' : 'Heritage'}
              </MonoTelemetry>
            </div>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold tracking-[0.03em] text-[#7A5B28]">
                  {locale === 'ta' ? 'நிறுவனர்' : 'Founder'}
                </dt>
                <dd className="mt-0.5 text-[#16202C] font-medium">
                  {locale === 'ta'
                    ? 'டாக்டர் கேப்டன் ஆர். பெல்லி'
                    : founder ?? 'Dr. Capt. R. Bellie'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.03em] text-[#7A5B28]">
                  {locale === 'ta' ? 'நிறுவப்பட்ட காலம்' : 'Establishment'}
                </dt>
                <dd className="mt-0.5 text-[#16202C]">
                  {locale === 'ta'
                    ? '1960-களின் பிற்பகுதி (50 ஆண்டுகளுக்கும் மேல்)'
                    : `${establishedEra ?? 'Late 1960s'} (${heritageSpan ?? 'More than five decades'})`}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.03em] text-[#7A5B28]">
                  {locale === 'ta' ? 'முகவரி' : 'Address'}
                </dt>
                <dd className="mt-0.5 text-[#16202C] leading-relaxed">
                  {locale === 'ta'
                    ? '28, கௌலி பிரவுன் ரோடு, ஆர்.எஸ். புரம், குமரன் மருத்துவமனை அருகில், கோயம்புத்தூர், தமிழ்நாடு'
                    : addressFormatted}
                </dd>
              </div>
            </dl>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/appointment"
                prefetch={false}
                className="min-h-[44px] px-5 py-2 inline-flex items-center gap-1.5 rounded-[3px] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322]"
              >
                <span>{dict.appointmentCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
              </Link>
              {directionsUrl && (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2 inline-flex items-center rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-[#0D1E33] text-sm font-semibold hover:bg-[#F8F8F6]"
                >
                  {dict.mobileDirectionsLabel}
                </a>
              )}
            </div>
          </aside>
        </div>

        <GoldFiligreeRule label={locale === 'ta' ? 'கிளினிக் அறைகள் & குழு' : 'INSIDE THE PRACTICE'} />

        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-light-strong)] pb-4">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0D1E33] font-medium">
              {locale === 'ta' ? 'கிளினிக் உட்புற வசதிகள்' : 'Inside the Clinic'}
            </h2>
            <Link
              href="/gallery"
              prefetch={false}
              className="editorial-link min-h-[44px] inline-flex items-center text-sm font-semibold text-[#0D1E33]"
            >
              {dict.clinicGalleryCta}
            </Link>
          </div>

          <div className="divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
            {bellieDentalHistory.facilityZones.map((zone, idx) => (
              <article
                key={zone.id}
                className="py-10 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="md:col-span-7 space-y-3">
                  <div className="flex items-baseline gap-3">
                    <MonoTelemetry className="text-[#7A5B28]">
                      0{idx + 1}
                    </MonoTelemetry>
                    <p className="text-xs font-semibold tracking-[0.03em] text-[#7A5B28]">
                      {locale === 'ta' ? zone.tamilSubtitle : zone.subtitle}
                    </p>
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#0D1E33] font-medium">
                    {locale === 'ta' ? zone.tamilTitle : zone.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#16202C] prose-measure">
                    {locale === 'ta' ? zone.tamilDescription : zone.description}
                  </p>
                  <ul className="pt-2 space-y-1.5 text-sm text-[#4B5866]">
                    {(locale === 'ta' ? zone.tamilHighlights : zone.highlights).map(
                      (h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B89352] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
                <MaskedFrameReveal className="md:col-span-5">
                  <OrnatePhotoFrame
                    className={
                      zone.aspectOrientation === 'portrait'
                        ? 'max-w-[348px] mx-auto md:ml-auto md:mr-0'
                        : 'w-full'
                    }
                  >
                    <div
                      className={`atelier-plate ${
                        zone.aspectOrientation === 'portrait'
                          ? 'aspect-[2/3] w-full'
                          : 'aspect-[3/2] w-full'
                      }`}
                    >
                      <Image
                        src={zone.imageSrc}
                        alt={zone.imageAlt}
                        fill
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 360px"
                        className={`object-cover ${zone.imageFocusClass ?? 'object-center'} transition-transform duration-700 group-hover:scale-[1.03]`}
                      />
                    </div>
                  </OrnatePhotoFrame>
                </MaskedFrameReveal>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
