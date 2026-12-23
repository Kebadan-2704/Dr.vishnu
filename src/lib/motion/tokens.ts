export const MOTION_DURATIONS = {
  instant: 0.1,
  micro: 0.18,
  ui: 0.3,
  reveal: 0.62,
  hero: 0.82,
  draw: 0.95,
} as const;

export const MOTION_EASINGS = {
  ascensionCurve: [0.16, 1, 0.3, 1] as const,
  editorialCurve: [0.22, 1, 0.36, 1] as const,
  gsapAscension: 'ascension',
  gsapOut: 'power3.out',
  gsapInOut: 'power2.inOut',
} as const;

export const MOTION_STAGGERS = {
  lines: 0.065,
  items: 0.055,
  maxTotal: 0.32,
} as const;

export const MOTION_SPRINGS = {
  indicator: { type: 'spring' as const, stiffness: 380, damping: 34, mass: 0.9 },
  tactile: { type: 'spring' as const, stiffness: 300, damping: 28 },
} as const;
