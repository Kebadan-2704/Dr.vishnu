'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, ExternalLink, Info } from 'lucide-react';
import {
  createAppointmentInquirySchema,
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

interface AppointmentInquiryFormProps {
  readonly directionsUrl?: string | null;
}

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || '';

interface TurnstileWidgetApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: 'light' | 'dark' | 'auto';
      callback: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

export function AppointmentInquiryForm({
  directionsUrl = null,
}: AppointmentInquiryFormProps) {
  const { locale, dict } = useLocale();
  const [serverFeedback, setServerFeedback] = useState<ApiFeedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const resolver = useMemo(
    () => zodResolver(createAppointmentInquirySchema(locale)),
    [locale]
  );

  const {
    register,
    handleSubmit,
    reset,
    trigger,
    formState: { errors, submitCount },
  } = useForm<AppointmentInquiryInput, unknown, AppointmentInquiryValues>({
    resolver,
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

  // Refresh already-displayed validation alerts into the newly selected language immediately
  useEffect(() => {
    if (submitCount > 0) {
      void trigger();
    }
  }, [locale, submitCount, trigger]);

  // Load optional Cloudflare Turnstile verification widget strictly when NEXT_PUBLIC_TURNSTILE_SITE_KEY is configured
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || typeof window === 'undefined') return;
    let cancelled = false;

    const getApi = () =>
      (window as unknown as { turnstile?: TurnstileWidgetApi }).turnstile;

    const mountWidget = () => {
      const api = getApi();
      const container = turnstileContainerRef.current;
      if (cancelled || !api || !container || turnstileWidgetIdRef.current) {
        return;
      }
      turnstileWidgetIdRef.current = api.render(container, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'light',
        callback: (token) => setTurnstileToken(token),
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken(''),
      });
    };

    if (getApi()) {
      mountWidget();
    } else {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = mountWidget;
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
      const api = getApi();
      if (api && turnstileWidgetIdRef.current) {
        api.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  const onSubmit = async (values: AppointmentInquiryValues) => {
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setServerFeedback({
        kind: 'error',
        message:
          locale === 'ta'
            ? 'சமர்ப்பிப்பதற்கு முன் கீழேயுள்ள பாதுகாப்புச் சரிபார்ப்பை முடிக்கவும்.'
            : 'Please complete the quick security check below before submitting.',
      });
      return;
    }

    setIsSubmitting(true);
    setServerFeedback(null);

    try {
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          preferredLanguage: locale,
          ...(turnstileToken ? { turnstileToken } : {}),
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
            (locale === 'ta'
              ? 'உங்கள் கோரிக்கை அனுப்பப்பட்டது. கிளினிக் ஊழியர்கள் நேரத்தை உறுதிப்படுத்தத் தொடர்பு கொள்வார்கள்.'
              : 'Inquiry delivered. Staff will contact you to confirm an appointment time.'),
          referenceId: payload.referenceId,
        });
        reset();
      } else if (payload.status === 'PENDING_BACKEND_INTEGRATION') {
        setServerFeedback({
          kind: 'pending',
          message:
            payload.message ||
            (locale === 'ta'
              ? 'ஆன்லைன் வரவேற்பறை இணைப்பு இன்னும் கிளினிக் சர்வர் அமைப்பிற்காகக் காத்திருக்கிறது.'
              : 'Online reception delivery integration is currently pending clinic server configuration.'),
        });
      } else {
        setServerFeedback({
          kind: 'error',
          message:
            payload.message ||
            (locale === 'ta'
              ? 'தகவல்களைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.'
              : 'Unable to submit inquiry right now. Please verify your entries and try again.'),
        });
      }
    } catch {
      setServerFeedback({
        kind: 'error',
        message:
          locale === 'ta'
            ? 'இணைய இணைப்புச் சிக்கல் ஏற்பட்டது. சற்று நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.'
            : 'A network error occurred while checking the appointment endpoint. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
      if (TURNSTILE_SITE_KEY && turnstileWidgetIdRef.current && typeof window !== 'undefined') {
        const api = (window as unknown as { turnstile?: TurnstileWidgetApi }).turnstile;
        api?.reset(turnstileWidgetIdRef.current);
        setTurnstileToken('');
      }
    }
  };

  return (
    <div className="bg-white border border-[var(--hairline-light-strong)] rounded-[2px] p-5 sm:p-7 md:p-10">
      <div className="border-b border-[var(--hairline-light)] pb-5 mb-6 space-y-2">
        <p className="text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
          {locale === 'ta' ? 'ஆலோசனை கோரிக்கை படிவம்' : 'Consultation request'}
        </p>
        <h2 className="font-serif text-2xl md:text-3xl text-[#0D1E33] font-medium">
          {locale === 'ta'
            ? 'நேர முன்பதிவுக்கான விவரங்களைப் பதிவு செய்க'
            : 'Request a Consultation Callback'}
        </h2>
        <p className="text-sm text-[#4B5866] leading-relaxed">
          {dict.appointmentNonConfirmNotice}
        </p>
      </div>

      {/* Data minimization & medical privacy notice */}
      <div className="mb-6 p-4 border-l-2 border-[#B89352] bg-[#EFECE5] flex items-start gap-3 text-sm text-[#16202C]">
        <Info className="h-5 w-5 text-[#0D1E33] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          {locale === 'ta'
            ? 'உங்கள் தனியுரிமைக்காகத் தொடர்பு விவரம் மற்றும் விருப்ப நேரத்தை மட்டும் பகிரவும். ஆதார் எண், மருத்துவ அறிக்கைகள் அல்லது புகைப்படங்களைப் பதிவேற்ற வேண்டாம்.'
            : 'For your privacy, please share only your contact details and preferred timing. Do not submit Aadhaar numbers, diagnostic reports, or photographs of dental conditions.'}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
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
              className="block text-sm font-semibold text-[#0F2744] mb-2"
            >
              {locale === 'ta' ? 'முழுப் பெயர்' : 'Full Name'}{' '}
              <span className="text-[#7A5C29]">*</span>
            </label>
            <input
              id="appointment-name"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'appointment-name-error' : undefined}
              placeholder={
                locale === 'ta' ? 'உதாரணம்: கார்த்திக் சுப்பிரமணியன்' : 'e.g., Karthik Subramanian'
              }
              className="w-full min-h-[48px] px-3.5 sm:px-4 rounded-lg border border-[var(--hairline-light-strong)] bg-white text-sm sm:text-base text-[#16202C] placeholder:text-[#4E5D6E]/70"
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
              className="block text-sm font-semibold text-[#0F2744] mb-2"
            >
              {locale === 'ta' ? 'தொலைபேசி எண்' : 'Contact Number'}{' '}
              <span className="text-[#7A5C29]">*</span>
            </label>
            <input
              id="appointment-phone"
              type="tel"
              autoComplete="tel"
              aria-invalid={Boolean(errors.contactNumber)}
              aria-describedby={
                errors.contactNumber ? 'appointment-phone-error' : undefined
              }
              placeholder={
                locale === 'ta' ? '10 இலக்க கைபேசி எண்' : '10-digit mobile or landline'
              }
              className="w-full min-h-[48px] px-3.5 sm:px-4 rounded-lg border border-[var(--hairline-light-strong)] bg-white text-sm sm:text-base text-[#16202C] placeholder:text-[#4E5D6E]/70"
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
              className="block text-sm font-semibold text-[#0F2744] mb-2"
            >
              {locale === 'ta'
                ? 'விரும்பும் தேதி (விருப்பம்)'
                : 'Preferred Consultation Date (Optional)'}
            </label>
            <input
              id="appointment-date"
              type="date"
              min={getTodayIsoDate()}
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={
                errors.preferredDate ? 'appointment-date-error' : undefined
              }
              className="w-full min-h-[48px] px-3.5 sm:px-4 rounded-lg border border-[var(--hairline-light-strong)] bg-white text-sm sm:text-base text-[#16202C]"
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
              className="block text-sm font-semibold text-[#0F2744] mb-2"
            >
              {locale === 'ta' ? 'மின்னஞ்சல் (விருப்பம்)' : 'Email Address (Optional)'}
            </label>
            <input
              id="appointment-email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'appointment-email-error' : undefined}
              placeholder={
                locale === 'ta' ? 'தகவல்களுக்கு விருப்ப மின்னஞ்சல்' : 'Optional email for updates'
              }
              className="w-full min-h-[48px] px-3.5 sm:px-4 rounded-lg border border-[var(--hairline-light-strong)] bg-white text-sm sm:text-base text-[#16202C] placeholder:text-[#4E5D6E]/70"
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

        {/* Preferred Time Period — stacks below lg so tablet 768px never squeezes 3-column radio text */}
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-[#0F2744]">
            {locale === 'ta' ? 'விரும்பும் நேரம்' : 'Preferred Time Period'}{' '}
            <span className="text-[#7A5C29]">*</span>
          </legend>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {preferredTimePeriodOptions.map((option) => (
              <label
                key={option.value}
                className="flex items-start gap-3 p-3.5 rounded-lg border border-[var(--hairline-light-strong)] bg-white hover:bg-[#EAF0F7]/45 cursor-pointer min-h-[48px] transition-colors"
              >
                <input
                  type="radio"
                  value={option.value}
                  className="mt-1 h-4 w-4 accent-[#0F2744] shrink-0"
                  {...register('preferredTimePeriod')}
                />
                <span className="text-sm text-[#16202C] leading-snug">
                  {locale === 'ta' ? option.tamilLabel : option.label}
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
        <div className="min-w-0">
          <label
            htmlFor="appointment-topic"
            className="block text-sm font-semibold text-[#0F2744] mb-2"
          >
            {locale === 'ta'
              ? 'ஆலோசனைக்கான பொதுத் தலைப்பு (விருப்பம்)'
              : 'General Area of Enquiry (Optional)'}
          </label>
          <select
            id="appointment-topic"
            className="w-full max-w-full min-h-[48px] px-3 sm:px-4 rounded-lg border border-[var(--hairline-light-strong)] bg-white text-xs sm:text-base text-[#16202C]"
            {...register('topic')}
          >
            {inquiryTopicOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {locale === 'ta' ? opt.tamilLabel : opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Consent Checkbox */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer min-h-[44px] py-1">
            <input
              type="checkbox"
              className="mt-1 h-5 w-5 accent-[#0F2744] shrink-0"
              aria-invalid={Boolean(errors.consentToContact)}
              aria-describedby={
                errors.consentToContact ? 'appointment-consent-error' : undefined
              }
              {...register('consentToContact')}
            />
            <span className="text-sm text-[#16202C] leading-relaxed">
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
            className={`p-4 rounded-xl border flex items-start gap-3 text-sm leading-relaxed ${
              serverFeedback.kind === 'success'
                ? 'bg-[#EAF0F7] border-[#0F2744] text-[#0B1B30]'
                : serverFeedback.kind === 'pending'
                ? 'bg-white border-[#B89352] text-[#16202C]'
                : 'bg-[#FDF2F0] border-[#8F2D24] text-[#5E1C16]'
            }`}
          >
            {serverFeedback.kind === 'success' ? (
              <CheckCircle2 className="h-5 w-5 text-[#0F2744] shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div>
              {serverFeedback.referenceId && (
                <p className="font-semibold text-[#0F2744] mb-1">
                  {locale === 'ta' ? 'விசாரணை எண்: ' : 'Inquiry Reference: '}
                  {serverFeedback.referenceId}
                </p>
              )}
              <p>{serverFeedback.message}</p>
              {serverFeedback.kind === 'pending' && (
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {directionsUrl && (
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-4 py-2 inline-flex items-center gap-1.5 rounded-[3px] bg-[#0D1E33] text-white text-xs sm:text-sm font-semibold hover:bg-[#071322] transition-colors"
                    >
                      <span>
                        {locale === 'ta'
                          ? 'Google வரைபடத்தில் பார்க்க'
                          : 'Open Google Maps Directions'}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#E8CC96]" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href="/contact"
                    prefetch={false}
                    className="min-h-[44px] px-3.5 py-2 inline-flex items-center rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-xs sm:text-sm font-semibold text-[#0D1E33] hover:border-[#B89352] transition-colors"
                  >
                    {locale === 'ta'
                      ? 'கிளினிக் முகவரி & வழிகாட்டி'
                      : 'Clinic address & directions'}
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          {TURNSTILE_SITE_KEY && (
            <div ref={turnstileContainerRef} className="w-full mb-1" />
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-[3px] border border-[#B89352]/45 shadow-[inset_0_1px_0_rgba(232,204,150,0.22)] bg-[#0D1E33] text-white font-semibold text-sm sm:text-base hover:bg-[#071322] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {isSubmitting
              ? locale === 'ta'
                ? 'சரிபார்க்கப்படுகிறது…'
                : 'Validating Request…'
              : locale === 'ta'
              ? 'ஆலோசனை கோரிக்கை அனுப்பவும்'
              : 'Request Consultation Callback'}
          </button>
          <p className="text-xs text-[#4E5D6E]">
            {locale === 'ta'
              ? 'கிளினிக் வரவேற்பறை நேரடியாக உறுதி செய்த பின்னரே நேரம் இறுதியாகும்'
              : 'Protected submission · Exact consultation timings confirmed directly by clinic staff'}
          </p>
        </div>
      </form>
    </div>
  );
}
