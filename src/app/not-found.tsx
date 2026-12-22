import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="editorial-section">
      <div className="editorial-container max-w-2xl space-y-6">
        <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6B5836]">
          Page Not Found
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-[#123D3A] font-medium">
          The page you requested could not be found.
        </h1>
        <p className="text-base text-[#202523] leading-relaxed">
          You may return to Dr. Vishnu’s portfolio overview, browse clinical focus areas, or visit the appointment inquiry page.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center rounded-[4px] bg-[#123D3A] text-white text-sm font-semibold"
          >
            Return home
          </Link>
          <Link
            href="/appointment"
            className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center rounded-[4px] border border-[#123D3A] text-[#123D3A] text-sm font-semibold"
          >
            Appointment inquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
