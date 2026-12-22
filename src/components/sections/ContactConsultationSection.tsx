import React from 'react';
import Link from 'next/link';
import { Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { getPublicClinicProfile } from '@/lib/governance';
import { ClickToLoadMap } from '@/components/sections/ClickToLoadMap';
import { LocalizedText } from '@/components/ui/LocalizedCopy';

interface ContactConsultationSectionProps {
  readonly showFullContactLink?: boolean;
}

export function ContactConsultationSection({
  showFullContactLink = true,
}: ContactConsultationSectionProps) {
  const clinic = getPublicClinicProfile();

  return (
    <section
      aria-labelledby="contact-consultation-heading"
      className="editorial-section bg-[#F5F3ED]"
    >
      <div className="editorial-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
              <LocalizedText k="contactEyebrow" />
            </p>
            <h2
              id="contact-consultation-heading"
              className="font-serif text-[length:var(--text-h2)] font-medium leading-[1.12] text-[#123D3A]"
            >
              <LocalizedText k="contactHeadline" />
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Link
              href="/appointment"
              className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold hover:bg-[#0D2F2D] transition-colors"
            >
              Request consultation callback
            </Link>
            {showFullContactLink && (
              <Link
                href="/contact"
                className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold hover:bg-[#E1EAE6] transition-colors"
              >
                Full contact information
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 border border-[var(--hairline-light-strong)] bg-white rounded-[4px] p-6 md:p-8 space-y-6">
            <div className="flex items-start gap-3.5">
              <MapPin className="h-5 w-5 text-[#123D3A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl text-[#123D3A] font-medium">
                  Clinic Address
                </h3>
                {clinic.address && (
                  <address className="mt-1 not-italic text-sm leading-relaxed text-[#202523]">
                    {clinic.address.line1}, {clinic.address.area}
                    <br />
                    {clinic.address.landmark}, {clinic.address.city}
                    <br />
                    {clinic.address.state}, {clinic.address.country}
                  </address>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 border-t border-[var(--hairline-light)]">
              <Clock className="h-5 w-5 text-[#123D3A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl text-[#123D3A] font-medium">
                  Consultation Hours
                </h3>
                <p className="mt-1 text-sm text-[#202523]">
                  {clinic.workingHours
                    ? clinic.workingHours
                    : 'Confirmed clinic timings pending direct verification from Bellie Dental Clinic prior to live publication.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 border-t border-[var(--hairline-light)]">
              <Phone className="h-5 w-5 text-[#123D3A] shrink-0 mt-1" aria-hidden="true" />
              <div className="space-y-2">
                <h3 className="font-serif text-xl text-[#123D3A] font-medium">
                  Direct Reception Channels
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
                    Official telephone number, WhatsApp enquiry number, and clinic email are configurable via site configuration and intentionally withheld until confirmed by the clinic—never replaced with fake numbers.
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
