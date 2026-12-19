import type { Locale } from './ui';

export interface TermEntry {
  abbr: string;
  names: Record<Locale, string>;
  role?: Record<Locale, string>;
  standardRef: string;
  typicalValue?: string;
}

/**
 * Centralized core terminology library (EN / ES).
 * Keep CN cross-references strictly in the Obsidian vault, not inside site source.
 */
export const coreTerms = {
  lc: {
    abbr: 'LC',
    names: {
      en: 'Lashing Capacity',
      es: 'Capacidad de Amarre',
    },
    role: {
      en: 'Working Limit',
      es: 'Límite de Trabajo',
    },
    standardRef: 'EN 12195-2',
    typicalValue: '2,500 daN (50 mm)',
  },
  wll: {
    abbr: 'WLL',
    names: {
      en: 'Working Load Limit',
      es: 'Límite de Carga de Trabajo',
    },
    role: {
      en: 'Standard Term',
      es: 'Término de Norma',
    },
    standardRef: 'EN 12195-2',
    typicalValue: '2,500 daN (50 mm)',
  },
  mbs: {
    abbr: 'MBS',
    names: {
      en: 'Minimum Breaking Strength',
      es: 'Resistencia Mínima a la Rotura',
    },
    role: {
      en: 'Lab Failure Only',
      es: 'Solo Ensayo en Lab.',
    },
    standardRef: 'EN 12195-2',
    typicalValue: '5,000 daN (50 mm)',
  },
  stf: {
    abbr: 'STF',
    names: {
      en: 'Standard Tension Force',
      es: 'Fuerza de Tensión Estándar',
    },
    role: {
      en: 'Preload',
      es: 'Pretensión',
    },
    standardRef: 'EN 12195-2',
    typicalValue: '350 daN (50 mm)',
  },
  shf: {
    abbr: 'SHF',
    names: {
      en: 'Standard Hand Force',
      es: 'Fuerza Manual Estándar',
    },
    role: {
      en: 'Handle Pull',
      es: 'Fuerza en Palanca',
    },
    standardRef: 'EN 12195-2',
    typicalValue: '50 daN',
  },
  dan: {
    abbr: 'daN',
    names: {
      en: 'decanewton',
      es: 'decanewton',
    },
    standardRef: 'SI / EN 12195-2',
    typicalValue: '1 daN = 10 N',
  },
  kgf: {
    abbr: 'kgf',
    names: {
      en: 'kilogram-force',
      es: 'kilogramo-fuerza',
    },
    standardRef: 'SI Conversion',
    typicalValue: '1 kgf = 9.80665 N',
  },
  lbf: {
    abbr: 'lbf',
    names: {
      en: 'pound-force',
      es: 'libra-fuerza',
    },
    standardRef: 'US WSTDA / FMCSA',
    typicalValue: '1 lbf = 4.44822 N',
  },
} as const satisfies Record<string, TermEntry>;

export type TermKey = keyof typeof coreTerms;

export function getTermLabel(key: TermKey, lang: Locale = 'en'): string {
  const entry = coreTerms[key];
  return `${entry.names[lang]} (${entry.abbr})`;
}

export function getTermShortTitle(key: TermKey, lang: Locale = 'en'): string {
  const entry = coreTerms[key];
  const role = 'role' in entry ? entry.role?.[lang] : undefined;
  return role ? `${entry.abbr} — ${entry.names[lang]} (${role})` : `${entry.abbr} — ${entry.names[lang]}`;
}
