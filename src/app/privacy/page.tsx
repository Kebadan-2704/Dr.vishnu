import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy notice, minimal data collection principles, and data retention policy for Dr. Vishnu and Bellie Dental Clinic.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ]}
        eyebrow="Data Protection & Governance"
        title="Privacy Policy"
        lead="How personal information is minimized, handled, and protected across this medical portfolio website."
      />

      <section className="editorial-section">
        <div className="editorial-container max-w-3xl space-y-8 text-[17px] leading-relaxed text-[#202523]">
          <section className="space-y-3">
            <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
              1. Minimal Personal Data Collection
            </h2>
            <p>
              This website serves as an informational portfolio for Dr. Vishnu and Bellie Dental Clinic. We do not operate an electronic medical records portal online. When you submit an appointment callback inquiry, we collect only your name, contact phone number, optional email address, preferred consultation date and session window, and explicit contact consent.
            </p>
            <p>
              Visitors are instructed never to submit national identification numbers (such as Aadhaar), detailed medical histories, diagnostic scan files, or intraoral photographs through website forms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
              2. Security &amp; Zero-PII Server Logging
            </h2>
            <p>
              Appointment inquiry payloads are validated on both client and server and are never written to application error logs or analytics events. Rate limiting uses salted one-way cryptographic hashes rather than storing raw visitor IP addresses persistently.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
              3. Third-Party Embeds &amp; Map Loading
            </h2>
            <p>
              Fonts are self-hosted at build time so browsing does not send visitor requests to Google font servers. Interactive maps use a click-to-load pattern so third-party map tiles do not load until you explicitly request the map.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl text-[#123D3A] font-medium">
              4. Data Retention &amp; Patient Rights
            </h2>
            <p>
              Once live reception delivery is enabled by the clinic, consultation inquiry messages are retained only as long as reasonably necessary to schedule and coordinate the requested visit (recommended retention ceiling: 90 days for unscheduled inquiry logs, subject to clinic administration policy and applicable Indian data protection law). You may request correction or deletion of inquiry records directly via clinic reception once contact channels are published.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
