export const featureFlags = {
  /**
   * When true (default), strictly prevents unverified medical credentials,
   * conflicting college names, exact graduation years, unconfirmed surname,
   * registration numbers, and unapproved testimonials from rendering publicly.
   */
  strictPublicationMode:
    process.env.NEXT_PUBLIC_STRICT_PUBLICATION_MODE !== 'false',

  /** Interactive ambient visualizers disabled when reduced motion is active */
  enable3DToothExplorer: false,
  enable3DImplantExplorer: false,
  enableDigitalScanVisualizer: false,
  enableCbctEducationalDiagram: false,

  /**
   * Bilingual support (English / Tamil) prioritized for patients in Coimbatore,
   * especially older visitors (Part 4).
   */
  enableTamilLocalization: true,

  /**
   * Patient Feedback Section (Section 14):
   * Disabled until clinic provides explicit approval and applicable Indian
   * dental ethics compliance sign-off. Never displays scraped or fabricated quotes.
   */
  enablePatientFeedbackSection: false,

  /**
   * Optional Administration Module (Section 15):
   * Disabled until persistent Supabase backend & clinic governance sign-off.
   */
  enableAdminModule: false,

  /**
   * Appointment inquiry route is active with full client & server validation,
   * rate limiting, and honeypot protection. Delivery status accurately reflects
   * whether backend channel env vars are configured.
   */
  enableAppointmentInquiry: true,

  /**
   * Pre-launch clinical review banner shown on educational treatment/article
   * routes while clinical sign-off is pending.
   */
  showClinicalReviewNotice: true,
} as const;

export function isAppointmentDeliveryConfigured(): boolean {
  const provider = process.env.APPOINTMENT_DELIVERY_PROVIDER;
  if (provider === 'webhook') {
    return Boolean(process.env.APPOINTMENT_WEBHOOK_URL);
  }
  if (provider === 'resend') {
    return Boolean(
      process.env.RESEND_API_KEY &&
        process.env.APPOINTMENT_FROM_EMAIL &&
        process.env.APPOINTMENT_TO_EMAIL
    );
  }
  if (provider === 'supabase') {
    return Boolean(
      process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
    );
  }
  return false;
}
