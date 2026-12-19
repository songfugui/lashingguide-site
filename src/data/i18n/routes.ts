import type { Locale } from './ui';

/**
 * Exact 1-to-1 EN <-> ES route pairs.
 * Only pages listed here display the subtle EN / ES switcher and emit bidirectional hreflang tags.
 */
export const pairedRoutes: Array<{ en: string; es: string }> = [
  { en: '/', es: '/es/' },
  { en: '/guides/', es: '/es/guides/' },
  { en: '/guides/lashing-capacity-vs-wll/', es: '/es/guides/lashing-capacity-vs-wll/' },
  { en: '/glossary/', es: '/es/glossary/' },
  { en: '/glossary/lc/', es: '/es/glossary/lc/' },
  { en: '/glossary/wll/', es: '/es/glossary/wll/' },
  { en: '/glossary/mbs/', es: '/es/glossary/mbs/' },
  { en: '/glossary/stf/', es: '/es/glossary/stf/' },
  { en: '/glossary/shf/', es: '/es/glossary/shf/' },
  { en: '/calculators/unit-converter/', es: '/es/calculators/unit-converter/' },
];

export function getRoutePair(canonicalPath: string): { en: string; es: string } | null {
  const normalized = canonicalPath.endsWith('/') ? canonicalPath : `${canonicalPath}/`;
  return pairedRoutes.find((p) => p.en === normalized || p.es === normalized) ?? null;
}

export function getAlternateHref(canonicalPath: string, currentLang: Locale): string | null {
  const pair = getRoutePair(canonicalPath);
  if (!pair) return null;
  return currentLang === 'es' ? pair.en : pair.es;
}
