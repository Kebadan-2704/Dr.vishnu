export type VerificationStatus =
  | 'VERIFIED'
  | 'CLIENT_PROVIDED'
  | 'PENDING_VERIFICATION'
  | 'CONFLICTING'
  | 'NOT_PROVIDED';

export interface GovernedFact<T> {
  readonly value: T;
  readonly status: VerificationStatus;
  readonly source: string;
  readonly publiclyPublishable: boolean;
  readonly verificationNote: string;
  readonly verifiedAt?: string;
}

export interface ClinicalReviewMeta {
  readonly reviewStatus: 'APPROVED' | 'PENDING_CLINICAL_REVIEW';
  readonly reviewerLabel: string;
  readonly lastReviewedDate: string | null;
  readonly note: string;
}

export type SupportedLocale = 'en' | 'ta';

export interface LocalizedText {
  readonly en: string;
  readonly ta: string;
}
