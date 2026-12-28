import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbEntry } from '@/lib/seo/structured-data';

interface BreadcrumbsProps {
  readonly items: readonly BreadcrumbEntry[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#4B5866]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className="h-3.5 w-3.5 text-[#7A5B28]" aria-hidden="true" />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className="min-h-[44px] inline-flex items-center font-medium text-[#0D1E33]"
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  prefetch={false}
                  className="min-h-[44px] inline-flex items-center px-1 hover:text-[#0D1E33] underline-offset-4 hover:underline"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
