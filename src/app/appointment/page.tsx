import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { AppointmentInquiryForm } from '@/components/forms/AppointmentInquiryForm';
import { AppointmentSchedulingNotes } from '@/components/forms/AppointmentSchedulingNotes';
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
        tamilEyebrow="பெல்லி டென்டல் கிளினிக் · கோயம்புத்தூர்"
        title="Appointment Inquiry"
        tamilTitle="நேர முன்பதிவு கோரிக்கை"
        lead="Submit your preferred consultation date and session window. Clinic staff will follow up directly to confirm available timings."
        tamilLead="உங்களுக்கு விருப்பமான தேதி மற்றும் நேரத்தைப் பதிவு செய்யுங்கள். கிளினிக் ஊழியர்கள் நேரத்தை உறுதிப்படுத்தத் தொடர்பு கொள்வார்கள்."
        folioCode="SCHEDULING · CALLBACK"
      />

      <section className="editorial-section">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <AppointmentInquiryForm directionsUrl={clinic.directionsUrl} />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <AppointmentSchedulingNotes
              formattedAddress={clinic.address?.formatted}
              workingHours={clinic.workingHours}
              phone={clinic.phone}
            />
          </aside>
        </div>
      </section>
    </>
  );
}
