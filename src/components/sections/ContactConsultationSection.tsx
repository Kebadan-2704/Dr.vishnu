import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { getPublicClinicProfile } from '@/lib/governance';
import { ClickToLoadMap } from '@/components/sections/ClickToLoadMap';
import { KineticHeading } from '@/components/typography/KineticHeading';
import { MonoTelemetry } from '@/components/typography/MonoTelemetry';
import { LocalizedClinicAddress, LocalizedText } from '@/components/ui/LocalizedCopy';

interface ContactConsultationSectionProps {
  readonly showFullContactLink?: boolean;
  readonly showSectionIndex?: boolean;
}

export function ContactConsultationSection({
  showFullContactLink = true,
  showSectionIndex = true,
}: ContactConsultationSectionProps) {
  const clinic = getPublicClinicProfile();

  return (
    <section
      aria-labelledby="contact-consultation-heading"
      className="editorial-section bg-[#F5F3ED]"
    >
      <div className="editorial-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[var(--hairline-light)] pb-7">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <MonoTelemetry className="text-[#6B5836]">
                {showSectionIndex ? '10' : 'RECEPTION'}
              </MonoTelemetry>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
                <LocalizedText k="contactEyebrow" />
              </p>
            </div>
            <KineticHeading
              as="h2"
              id="contact-consultation-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.09] text-[#123D3A]"
            >
              <LocalizedText k="contactHeadline" />
            </KineticHeading>
          </div>

          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Link
              href="/appointment"
              className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors"
            >
              <LocalizedText k="contactAppointmentCta" />
              <ArrowUpRight className="h-4 w-4 text-[#DECAA6]" aria-hidden="true" />
            </Link>
            {showFullContactLink && (
              <Link
                href="/contact"
                className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold hover:bg-[#E1EAE6] transition-colors"
              >
                <LocalizedText k="contactFullCta" />
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 divide-y divide-[var(--hairline-light-strong)] border-y border-[var(--hairline-light-strong)]">
            <div className="py-5 flex items-start gap-3.5">
              <MapPin className="h-5 w-5 text-[#123D3A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl text-[#123D3A] font-medium">
                  <LocalizedText k="contactAddressTitle" />
                </h3>
                {clinic.address && <LocalizedClinicAddress address={clinic.address} />}
              </div>
            </div>

            <div className="py-5 flex items-start gap-3.5">
              <Clock className="h-5 w-5 text-[#123D3A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl text-[#123D3A] font-medium">
                  <LocalizedText k="contactHoursTitle" />
                </h3>
                <p className="mt-1 text-sm text-[#202523] leading-relaxed">
                  {clinic.workingHours ? (
                    clinic.workingHours
                  ) : (
                    <LocalizedText k="contactHoursPending" />
                  )}
                </p>
              </div>
            </div>

            <div className="py-5 flex items-start gap-3.5">
              <Phone className="h-5 w-5 text-[#123D3A] shrink-0 mt-1" aria-hidden="true" />
              <div className="space-y-2">
                <h3 className="font-serif text-xl text-[#123D3A] font-medium">
                  <LocalizedText k="contactReceptionTitle" />
                </h3>
                {clinic.phone || clinic.whatsapp || clinic.email ? (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {clinic.phone && (
                      <a
                        href={`tel:${clinic.phone.replace(/\s+/g, '')}`}
                        className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 rounded-[4px] bg-[#123D3A] text-white text-sm font-medium"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>Call {clinic.phone}</span>
                      </a>
                    )}
                    {clinic.whatsapp && (
                      <a
                        href={`https://wa.me/${clinic.whatsapp.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-medium"
                      >
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                        <span>WhatsApp Enquiry</span>
                      </a>
                    )}
                    {clinic.email && (
                      <a
                        href={`mailto:${clinic.email}`}
                        className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 rounded-[4px] border border-[var(--hairline-light-strong)] text-[#123D3A] text-sm font-medium"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{clinic.email}</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-[#4E5955] leading-relaxed">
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
