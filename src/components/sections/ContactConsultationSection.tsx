import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { getPublicClinicProfile } from '@/lib/governance';
import { ClickToLoadMap } from '@/components/sections/ClickToLoadMap';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { CopyAddressButton } from '@/components/ui/CopyAddressButton';
import { LocalizedClinicAddress, LocalizedText } from '@/components/ui/LocalizedCopy';

interface ContactConsultationSectionProps {
  readonly showFullContactLink?: boolean;
  readonly showSectionIndex?: boolean;
}

export function ContactConsultationSection({
  showFullContactLink = true,
}: ContactConsultationSectionProps) {
  const clinic = getPublicClinicProfile();

  return (
    <section
      aria-labelledby="contact-consultation-heading"
      className="editorial-section bg-[#EFECE5]"
    >
      <div className="editorial-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[var(--hairline-light-strong)] pb-6">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
              <LocalizedText k="contactEyebrow" />
            </p>
            <KineticHeading
              as="h2"
              id="contact-consultation-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.06] text-[#0D1E33]"
            >
              <LocalizedText k="contactHeadline" />
            </KineticHeading>
          </div>

          <div className="lg:col-span-5 flex flex-wrap gap-3.5 lg:justify-end">
            <Link
              href="/appointment"
              prefetch={false}
              className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center gap-2 rounded-[3px] border border-[#B89352]/45 shadow-[inset_0_1px_0_rgba(232,204,150,0.22)] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors"
            >
              <LocalizedText k="contactAppointmentCta" />
              <ArrowUpRight className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
            </Link>
            {showFullContactLink && (
              <Link
                href="/contact"
                prefetch={false}
                className="min-h-[48px] px-5 py-3 inline-flex items-center justify-center rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-[#0D1E33] text-sm font-semibold hover:bg-[#0D1E33] hover:text-white transition-colors"
              >
                <LocalizedText k="contactFullCta" />
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)] flex flex-col justify-between">
            <div className="py-6 flex items-start gap-4">
              <MapPin className="h-5 w-5 text-[#7A5B28] mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl text-[#0D1E33] font-medium">
                  <LocalizedText k="contactAddressTitle" />
                </h3>
                {clinic.address && (
                  <>
                    <LocalizedClinicAddress address={clinic.address} />
                    <CopyAddressButton addressText={clinic.address.formatted} />
                  </>
                )}
              </div>
            </div>

            <div className="py-6 flex items-start gap-4">
              <Clock className="h-5 w-5 text-[#7A5B28] mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl text-[#0D1E33] font-medium">
                  <LocalizedText k="contactHoursTitle" />
                </h3>
                <p className="mt-1 text-sm text-[#4B5866] leading-relaxed">
                  {clinic.workingHours ? (
                    clinic.workingHours
                  ) : (
                    <LocalizedText k="contactHoursPending" />
                  )}
                </p>
              </div>
            </div>

            <div className="py-6 flex items-start gap-4">
              <Phone className="h-5 w-5 text-[#7A5B28] mt-1 shrink-0" aria-hidden="true" />
              <div className="space-y-2">
                <h3 className="font-serif text-xl text-[#0D1E33] font-medium">
                  <LocalizedText k="contactReceptionTitle" />
                </h3>
                {clinic.phone || clinic.whatsapp || clinic.email ? (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {clinic.phone && (
                      <a
                        href={`tel:${clinic.phone.replace(/\s+/g, '')}`}
                        className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 rounded-[3px] bg-[#0D1E33] text-white text-sm font-medium"
                      >
                        <Phone className="h-4 w-4 text-[#E8CC96]" aria-hidden="true" />
                        <span>Call {clinic.phone}</span>
                      </a>
                    )}
                    {clinic.whatsapp && (
                      <a
                        href={`https://wa.me/${clinic.whatsapp.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-[#0D1E33] text-sm font-medium"
                      >
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                        <span>WhatsApp Enquiry</span>
                      </a>
                    )}
                    {clinic.email && (
                      <a
                        href={`mailto:${clinic.email}`}
                        className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-[#0D1E33] text-sm font-medium"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{clinic.email}</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-[#4B5866] leading-relaxed">
                    <LocalizedText k="contactReceptionPending" />
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ClickToLoadMap
              addressFormatted={clinic.address?.formatted ?? ''}
              directionsUrl={clinic.directionsUrl ?? ''}
              coordinates={clinic.mapCoordinates}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
