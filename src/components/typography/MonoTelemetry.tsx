import React from 'react';

interface MonoTelemetryProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

/**
 * Constrained technical metadata display using IBM Plex Mono with tabular figures.
 * Used exclusively for clinical indices (01/05), geographic coordinates, and CBCT/scan readouts.
 */
export function MonoTelemetry({ children, className = '' }: MonoTelemetryProps) {
  return (
    <span
      className={`font-mono text-[length:var(--text-mono)] tracking-[0.08em] uppercase tabular-nums ${className}`}
    >
      {children}
    </span>
  );
}
