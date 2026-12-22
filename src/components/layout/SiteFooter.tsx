import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { getPublicClinicProfile, getPublicDoctorProfile } from '@/lib/governance';

export function SiteFooter() {
  const doctor = getPublicDoctorProfile();
  const clinic = getPublicClinicProfile();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#102523] text-[#F5F3ED] border-t border-[var(--hairline-dark)]">
      <div className="editorial-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[var(--hairline-dark)]">
          {/* Doctor & Institutional Identity */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#B49A70] font-semibold">
                {siteConfig.brandConcept}
              </p>
              <h2 className="mt-2 font-serif text-3xl text-white font-medium">
                {doctor.workingName}
              </h2>
              <p className="mt-1 text-sm text-[#C9D8D3]">
                {doctor.profession}
                {doctor.approvedQualifications
                  ? ` · ${doctor.approvedQualifications.join(', ')}`
                  : ''}
              </p>
              {!doctor.approvedQualifications && (
                <p className="mt-1 text-xs text-[#C9D8D3]/75">
                  Formal academic qualifications &amp; registration number awaiting documentary sign-off prior to live credential display.
                </p>
              )}
            </div>

            <div className="pt-2 text-sm text-[#C9D8D3] space-y-1.5">
              <p className="font-semibold text-white">{clinic.name}</p>
              {clinic.address && (
                <address className="not-italic leading-relaxed text-[#C9D8D3]">
                  {clinic.address.line1}, {clinic.address.area}
                  <br />
                  {clinic.address.landmark}, {clinic.address.city}, {clinic.address.state}
                </address>
              )}
              <p className="text-xs text-[#B49A70] pt-1">
                {clinic.workingHours
                  ? `Consultation hours: ${clinic.workingHours}`
                  : 'Confirmed clinic hours & direct reception numbers awaiting clinic sign-off.'}
              </p>
            </div>
          </div>

          {/* Professional Portfolio Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.14em] text-[#B49A70] font-semibold">
              Portfolio
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/about', label: 'About Dr. Vishnu' },
                { href: '/journey', label: 'Professional Journey' },
                { href: '/legacy', label: 'Family Legacy' },
                { href: '/bellie-dental', label: 'Bellie Dental Clinic' },
                { href: '/gallery', label: 'Clinic Gallery' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 text-[#C9D8D3] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical & Patient Resources */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.14em] text-[#B49A70] font-semibold">
              Clinical &amp; Education
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/expertise', label: 'Areas of Expertise' },
                { href: '/technology', label: 'Digital Dentistry' },
                { href: '/patient-resources', label: 'Patient Resources' },
                { href: '/insights', label: 'Educational Articles' },
                { href: '/faq', label: 'Frequently Asked Questions' },
                { href: '/appointment', label: 'Appointment Inquiry' },
                { href: '/contact', label: 'Contact & Directions' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 text-[#C9D8D3] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Governance & Compliance */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.14em] text-[#B49A70] font-semibold">
              Compliance
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="inline-block py-1 text-[#C9D8D3] hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/medical-disclaimer"
                  className="inline-block py-1 text-[#C9D8D3] hover:text-white transition-colors"
                >
                  Medical Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  href="/accessibility"
                  className="inline-block py-1 text-[#C9D8D3] hover:text-white transition-colors"
                >
                  Accessibility Statement
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#C9D8D3]/80">
          <p>
            &copy; {currentYear} {doctor.workingName} &middot; {clinic.name}. Educational information does not replace an individualized clinical evaluation.
          </p>
          <p>Coimbatore, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
