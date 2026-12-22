'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import {
  appointmentInquirySchema,
  getTodayIsoDate,
  inquiryTopicOptions,
  preferredTimePeriodOptions,
  type AppointmentInquiryInput,
  type AppointmentInquiryValues,
} from '@/lib/validation/appointment';
import { useLocale } from '@/hooks/use-locale';

interface ApiFeedback {
  readonly kind: 'success' | 'pending' | 'error';
  readonly message: string;
  readonly referenceId?: string;
}

export function AppointmentInquiryForm() {
  const { locale, dict } = useLocale();
  const [serverFeedback, setServerFeedback] = useState<ApiFeedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AppointmentInquiryInput, unknown, AppointmentInquiryValues>({
    resolver: zodResolver(appointmentInquirySchema),
    defaultValues: {
      name: '',
      contactNumber: '',
      email: '',
      preferredDate: '',
      preferredTimePeriod: 'morning',
      topic: 'general-consultation',
      preferredLanguage: locale,
      consentToContact: false,
      website: '',
    },
  });

  const onSubmit = async (values: AppointmentInquiryValues) => {
    setIsSubmitting(true);
    setServerFeedback(null);

    try {
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          preferredLanguage: locale,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        status?: string;
        referenceId?: string;
        message?: string;
      };

      if (response.ok && payload.ok) {
        setServerFeedback({
          kind: 'success',
          message:
            payload.message ||
            'Inquiry delivered. Staff will contact you to confirm an appointment time.',
          referenceId: payload.referenceId,
        });
        reset();
      } else if (payload.status === 'PENDING_BACKEND_INTEGRATION') {
        setServerFeedback({
          kind: 'pending',
          message:
            payload.message ||
            'Online reception delivery integration is currently pending clinic server configuration.',
        });
      } else {
        setServerFeedback({
          kind: 'error',
          message:
            payload.message ||
            'Unable to submit inquiry right now. Please verify your entries and try again.',
        });
      }
    } catch {
      setServerFeedback({
        kind: 'error',
        message:
          'A network error occurred while checking the appointment endpoint. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-[var(--hairline-light-strong)] rounded-[4px] p-6 md:p-10">
      <div className="border-b border-[var(--hairline-light)] pb-5 mb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.14em] text-[#6B5836] font-semibold">
          {locale === 'ta' ? 'ஆலோசனை கோரிக்கை படிவம்' : 'Consultation Request'}
        </p>
        <h2 className="font-serif text-2xl md:text-3xl text-[#123D3A] font-medium">
          {locale === 'ta'
            ? 'நேர முன்பதிவுக்கான விவரங்களைப் பதிவு செய்க'
            : 'Request a Consultation Callback'}
        </h2>
        <p className="text-sm text-[#4E5955] leading-relaxed">
          {dict.appointmentNonConfirmNotice}
        </p>
      </div>

      {/* Data minimization & medical privacy notice */}
      <div className="mb-6 p-4 rounded-[4px] bg-[#F5F3ED] border border-[var(--hairline-light)] flex items-start gap-3 text-sm text-[#202523]">
        <Info className="h-5 w-5 text-[#123D3A] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          For your privacy, please share only your contact details and preferred timing. Do not submit Aadhaar numbers, diagnostic reports, or photographs of dental conditions.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Honeypot field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website-field">Leave empty</label>
          <input
            id="website-field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('website')}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label
              htmlFor="appointment-name"
              className="block text-sm font-semibold text-[#123D3A] mb-2"
            >
              {locale === 'ta' ? 'முழுப் பெயர்' : 'Full Name'}{' '}
              <span className="text-[#6B5836]">*</span>
            </label>
            <input
              id="appointment-name"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'appointment-name-error' : undefined}
              className="w-full min-h-[48px] px-4 rounded-[4px] border border-[var(--hairline-light-strong)] bg-white text-[#202523] placeholder:text-[#4E5955]/70"
              placeholder="e.g., Karthik Subramanian"
              {...register('name')}
            />
            {errors.name && (
              <p
                id="appointment-name-error"
                role="alert"
                className="mt-1.5 text-sm text-[#8F2D24]"
              >
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Contact Number */}
          <div>
            <label
              htmlFor="appointment-phone"
              className="block text-sm font-semibold text-[#123D3A] mb-2"
            >
              {locale === 'ta' ? 'தொலைபேசி எண்' : 'Contact Number'}{' '}
              <span className="text-[#6B5836]">*</span>
            </label>
            <input
              id="appointment-phone"
              type="tel"
              autoComplete="tel"
              aria-invalid={Boolean(errors.contactNumber)}
              aria-describedby={
                errors.contactNumber ? 'appointment-phone-error' : undefined
              }
              className="w-full min-h-[48px] px-4 rounded-[4px] border border-[var(--hairline-light-strong)] bg-white text-[#202523] placeholder:text-[#4E5955]/70"
              placeholder="10-digit mobile or landline"
              {...register('contactNumber')}
            />
            {errors.contactNumber && (
              <p
                id="appointment-phone-error"
                role="alert"
                className="mt-1.5 text-sm text-[#8F2D24]"
              >
                {errors.contactNumber.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Preferred Date */}
          <div>
            <label
              htmlFor="appointment-date"
              className="block text-sm font-semibold text-[#123D3A] mb-2"
            >
              {locale === 'ta' ? 'விரும்பும் தேதி' : 'Preferred Consultation Date'}{' '}
              <span className="text-[#6B5836]">*</span>
            </label>
            <input
              id="appointment-date"
              type="date"
              min={getTodayIsoDate()}
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={
                errors.preferredDate ? 'appointment-date-error' : undefined
              }
              className="w-full min-h-[48px] px-4 rounded-[4px] border border-[var(--hairline-light-strong)] bg-white text-[#202523]"
              {...register('preferredDate')}
            />
            {errors.preferredDate && (
              <p
                id="appointment-date-error"
                role="alert"
                className="mt-1.5 text-sm text-[#8F2D24]"
              >
                {errors.preferredDate.message}
              </p>
            )}
          </div>

          {/* Optional Email */}
          <div>
            <label
              htmlFor="appointment-email"
              className="block text-sm font-semibold text-[#123D3A] mb-2"
            >
              {locale === 'ta' ? 'மின்னஞ்சல் (விருப்பம்)' : 'Email Address (Optional)'}
            </label>
            <input
              id="appointment-email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'appointment-email-error' : undefined}
              className="w-full min-h-[48px] px-4 rounded-[4px] border border-[var(--hairline-light-strong)] bg-white text-[#202523]"
              placeholder="Optional email for callback confirmation"
              {...register('email')}
            />
            {errors.email && (
              <p
                id="appointment-email-error"
                role="alert"
                className="mt-1.5 text-sm text-[#8F2D24]"
              >
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        {/* Preferred Time Period */}
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-[#123D3A]">
            {locale === 'ta' ? 'விரும்பும் நேரம்' : 'Preferred Time Period'}{' '}
            <span className="text-[#6B5836]">*</span>
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {preferredTimePeriodOptions.map((option) => (
              <label
                key={option.value}
                className="flex items-start gap-3 p-3.5 rounded-[4px] border border-[var(--hairline-light-strong)] bg-[#F5F3ED]/60 hover:bg-[#E1EAE6]/60 cursor-pointer min-h-[48px]"
              >
                <input
                  type="radio"
                  value={option.value}
                  className="mt-1 h-4 w-4 accent-[#123D3A]"
                  {...register('preferredTimePeriod')}
                />
                <span className="text-sm text-[#202523] leading-snug">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
          {errors.preferredTimePeriod && (
            <p role="alert" className="text-sm text-[#8F2D24]">
              {errors.preferredTimePeriod.message}
            </p>
          )}
        </fieldset>

        {/* General Inquiry Category */}
        <div>
          <label
            htmlFor="appointment-topic"
            className="block text-sm font-semibold text-[#123D3A] mb-2"
          >
            {locale === 'ta'
              ? 'ஆலோசனைக்கான பொதுத் தலைப்பு (விருப்பம்)'
              : 'General Area of Enquiry (Optional)'}
          </label>
          <select
            id="appointment-topic"
            className="w-full min-h-[48px] px-4 rounded-[4px] border border-[var(--hairline-light-strong)] bg-white text-[#202523]"
            {...register('topic')}
          >
            {inquiryTopicOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Consent Checkbox */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer min-h-[44px] py-1">
            <input
              type="checkbox"
              className="mt-1 h-5 w-5 accent-[#123D3A] shrink-0"
              aria-invalid={Boolean(errors.consentToContact)}
              aria-describedby={
                errors.consentToContact ? 'appointment-consent-error' : undefined
              }
              {...register('consentToContact')}
            />
            <span className="text-sm text-[#202523] leading-relaxed">
              {locale === 'ta'
                ? 'எனது நேர முன்பதிவு கோரிக்கை தொடர்பாக பெல்லி டென்டல் கிளினிக் ஊழியர்கள் என்னைத் தொடர்பு கொள்ள சம்மதிக்கிறேன்.'
                : 'I consent to Bellie Dental Clinic staff contacting me via phone or message regarding this appointment inquiry. I understand that submitting this form does not confirm a consultation slot.'}
            </span>
          </label>
          {errors.consentToContact && (
            <p
              id="appointment-consent-error"
              role="alert"
              className="mt-1.5 text-sm text-[#8F2D24]"
            >
              {errors.consentToContact.message}
            </p>
          )}
        </div>

        {/* Submission Feedback */}
        {serverFeedback && (
          <div
            role="status"
            aria-live="polite"
            className={`p-4 rounded-[4px] border flex items-start gap-3 text-sm leading-relaxed ${
              serverFeedback.kind === 'success'
                ? 'bg-[#E1EAE6] border-[#123D3A] text-[#102523]'
                : serverFeedback.kind === 'pending'
                ? 'bg-[#F5F3ED] border-[#B49A70] text-[#202523]'
                : 'bg-[#FDF2F0] border-[#8F2D24] text-[#5E1C16]'
            }`}
          >
            {serverFeedback.kind === 'success' ? (
              <CheckCircle2 className="h-5 w-5 text-[#123D3A] shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div>
              {serverFeedback.referenceId && (
                <p className="font-semibold text-[#123D3A] mb-1">
                  Inquiry Reference: {serverFeedback.referenceId}
                </p>
              )}
              <p>{serverFeedback.message}</p>
            </div>
          </div>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="min-h-[50px] px-8 py-3 rounded-[4px] bg-[#123D3A] text-white font-semibold text-base hover:bg-[#0D2F2D] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {isSubmitting
              ? 'Validating Request…'
              : locale === 'ta'
              ? 'ஆலோசனை கோரிக்கை அனுப்பவும்'
              : 'Request Consultation Callback'}
          </button>
          <p className="text-xs text-[#4E5955]">
            Protected by input validation and rate limiting · No invented slot availability
          </p>
        </div>
      </form>
    </div>
  );
}
