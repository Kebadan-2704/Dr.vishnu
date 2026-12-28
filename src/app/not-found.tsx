import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="editorial-section">
      <div className="editorial-container max-w-2xl space-y-6">
        <p className="text-xs font-semibold tracking-[0.04em] text-[#7A5B28]">
          Page not found
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-[#0D1E33] font-medium leading-[1.06]">
          The page you requested could not be found.
        </h1>
        <p className="text-base text-[#4B5866] leading-relaxed">
          You may return to Dr. Vishnu’s portfolio overview, browse clinical focus areas, or visit the appointment inquiry page.
        </p>
        <div className="flex flex-wrap gap-3.5 pt-2">
          <Link
            href="/"
            className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center rounded-[3px] bg-[#0D1E33] text-white text-sm font-semibold hover:bg-[#071322] transition-colors"
          >
            Return home
          </Link>
          <Link
            href="/appointment"
            prefetch={false}
            className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center rounded-[3px] border border-[var(--hairline-light-strong)] bg-white text-[#0D1E33] text-sm font-semibold hover:bg-[#EFECE5] transition-colors"
          >
            Appointment inquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
