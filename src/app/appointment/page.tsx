import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { AppointmentInquiryForm } from '@/components/forms/AppointmentInquiryForm';
import { getPublicClinicProfile } from '@/lib/governance';

export const metadata: Metadata = {
  title: 'Appointment Inquiry',
  description:
    'Request an appointment callback at Bellie Dental Clinic in R.S. Puram, Coimbatore. Submitting an inquiry does not confirm an appointment slot.',
  alternates: { canonical: '/appointment' },
};

export default function AppointmentPage() {
  const clinic = getPublicClinicProfile();

  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Appointment Inquiry', path: '/appointment' },
        ]}
        eyebrow="Bellie Dental Clinic · Coimbatore"
        title="Appointment Inquiry"
        lead="Submit your preferred consultation date and session window. Clinic staff will follow up directly to confirm available timings."
      />

      <section className="editorial-section">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <AppointmentInquiryForm />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[var(--hairline-light-strong)] bg-white rounded-[4px] p-6 space-y-4">
              <h2 className="font-serif text-2xl text-[#123D3A] font-medium">
                Important Scheduling Notes
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-[#202523] list-disc pl-5">
                <li>
                  <strong>No Instant Confirmation:</strong> Submitting this request never guarantees a fixed appointment slot until staff confirm directly with you.
                </li>
                <li>
                  <strong>Clinic Address:</strong> {clinic.address?.formatted}
                </li>
                <li>
                  <strong>Clinic Hours:</strong>{' '}
                  {clinic.workingHours
                    ? clinic.workingHours
                    : 'Confirmed operating hours pending clinic verification prior to launch.'}
                </li>
                <li>
                  <strong>Direct Reception Line:</strong>{' '}
                  {clinic.phone
                    ? clinic.phone
                    : 'Pending official telephone & WhatsApp verification.'}
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
