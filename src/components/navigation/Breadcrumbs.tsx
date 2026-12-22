import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbEntry } from '@/lib/seo/structured-data';

interface BreadcrumbsProps {
  readonly items: readonly BreadcrumbEntry[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-[#4E5955]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <ChevronRight className="h-3.5 w-3.5 text-[#6B5836]" aria-hidden="true" />
              )}
              {isLast ? (
                <span aria-current="page" className="font-medium text-[#123D3A]">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className="hover:text-[#123D3A] underline-offset-4 hover:underline py-1"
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
