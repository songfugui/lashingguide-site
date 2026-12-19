export type Locale = 'en' | 'es';

export interface UiDictionary {
  layout: {
    skip: string;
    brandAria: string;
    brandSub: string;
    navLabel: string;
    mobileNavLabel: string;
    menuToggle: string;
    home: string;
    guides: string;
    standards: string;
    glossary: string;
    calculators: string;
    about: string;
    cta: string;
    footerDesc: string;
    footerCol1: string;
    footerCol2: string;
    footerCol3: string;
    footerGuide1: string;
    footerGuide2: string;
    footerStd1: string;
    footerStd2: string;
    footerStd3: string;
    footerAbout: string;
    footerBottomLeft: string;
    footerBottomRight: string;
  };
  article: {
    home: string;
    checkedAgainst: string;
    read: string;
    unit: string;
    editorial: string;
    editorialLabel: string;
    directAria: string;
    directTitle: string;
    verifiedBadge: string;
    faqTitle: string;
    relatedTitle: string;
    tocAria: string;
    onThisPage: string;
    refSheet: string;
    wllVsLc: string;
    identical: string;
    mbsRatio: string;
    openConverter: string;
  };
  converter: {
    presetLabel: string;
    stfPresetLabel: string;
    stfPresetNote: string;
    stfStdLabel: string;
    stfErgoLabel: string;
    stfHeavyLabel: string;
    stfStdNote: string;
    stfErgoNote: string;
    stfHeavyNote: string;
    kgfLabel: string;
    lbfLabel: string;
    verifiedBasis: string;
    example: string;
    disclaimer: string;
  };
  glossary: {
    referenceLabel: string;
    categoryLabel: string;
    directDefTitle: string;
    whyHeadingPrefix: string;
    whyHeadingSuffix: string;
    mistakeHeading: string;
    mistakeCalloutHead: string;
    typicalHeading: string;
    typicalLabel: string;
    relatedTitle: string;
    tocWhy: string;
    tocMistake: string;
    tocTypical: string;
  };
}

export const uiDict: Record<Locale, UiDictionary> = {
  en: {
    layout: {
      skip: 'Skip to main content',
      brandAria: 'LashingGuide Homepage',
      brandSub: 'CARGO SECURING MANUAL',
      navLabel: 'Primary navigation',
      mobileNavLabel: 'Mobile navigation',
      menuToggle: 'Toggle navigation menu',
      home: 'Home',
      guides: 'Guides',
      standards: 'Standards',
      glossary: 'Glossary',
      calculators: 'Calculators',
      about: 'About',
      cta: 'daN Converter',
      footerDesc:
        'An independent cargo lashing knowledge base maintained by specialists with over a decade in load restraint. We do not sell straps here.',
      footerCol1: 'Guides',
      footerCol2: 'Standards & Tools',
      footerCol3: 'Methodology',
      footerGuide1: 'LC vs WLL Explained',
      footerGuide2: 'All Guides',
      footerStd1: 'EN 12195-2 Standard',
      footerStd2: 'Standards Index',
      footerStd3: 'Cargo Lashing Glossary',
      footerAbout: 'Editorial & Verification',
      footerBottomLeft: 'LashingGuide.com — Neutral Cargo Securing Reference',
      footerBottomRight: 'Editorial & Corrections:',
    },
    article: {
      home: 'Home',
      checkedAgainst: 'Checked against',
      read: 'read',
      unit: 'Unified unit:',
      editorial: 'LashingGuide Team',
      editorialLabel: 'Editorial:',
      directAria: 'Direct Answer Key Facts',
      directTitle: 'Direct Answer · Key Facts',
      verifiedBadge: 'Verified Summary',
      faqTitle: 'Frequently Asked Questions',
      relatedTitle: 'Related Guides & Tools',
      tocAria: 'Table of contents and quick formulas',
      onThisPage: 'On This Page',
      refSheet: 'Verified Reference Sheet',
      wllVsLc: 'WLL vs LC',
      identical: 'Identical',
      mbsRatio: 'MBS Ratio',
      openConverter: 'Open daN Converter',
    },
    converter: {
      presetLabel: 'Typical LC presets:',
      stfPresetLabel: '50 mm (LC 2,500 daN) STF tiers:',
      stfPresetNote: 'Cross-catalog EN 12195-2 benchmark: Standard 300–450 daN · Ergo 500–600 daN · High-Preload 900 daN. Sewn-in label governs.',
      stfStdLabel: 'Standard (300–450) · 350 daN',
      stfErgoLabel: 'Ergo (500–600) · 500 daN',
      stfHeavyLabel: 'High-Preload · 900 daN',
      stfStdNote: 'Selected: Standard 50 mm ratchet (benchmark 300–450 daN; loaded 350 daN representative value). LC stays 2,500 daN.',
      stfErgoNote: 'Selected: Ergo long-handle 50 mm ratchet (benchmark 500–600 daN; loaded 500 daN representative value). LC stays 2,500 daN.',
      stfHeavyNote: 'Selected: High-preload heavy-duty 50 mm ratchet (benchmark 900 daN). LC stays 2,500 daN.',
      kgfLabel: 'kgf (kilogram-force)',
      lbfLabel: 'lbf (pound-force)',
      verifiedBasis: 'Verified Basis:',
      example: 'Example:',
      disclaimer:
        'Unit conversion only — not load planning. Plan with LC (2:1 EN) or WLL (3:1 WSTDA), never MBS. On EN 12195-2 blue labels, 5,000 daN is closed-loop LC (2 × 2,500 daN), not MBS.',
    },
    glossary: {
      referenceLabel: 'Reference:',
      categoryLabel: 'Category:',
      directDefTitle: 'Direct Definition',
      whyHeadingPrefix: '1. Why',
      whyHeadingSuffix: 'Matters in Procurement & Inspection',
      mistakeHeading: '2. Common Buyer & Operator Mistake',
      mistakeCalloutHead: 'Procurement & Field Caution',
      typicalHeading: '3. Typical Reference Value',
      typicalLabel: 'Typical Specification',
      relatedTitle: 'Related Glossary Terms',
      tocWhy: '1. Procurement & Inspection',
      tocMistake: '2. Common Mistake',
      tocTypical: '3. Typical Value',
    },
  },
  es: {
    layout: {
      skip: 'Saltar al contenido principal',
      brandAria: 'Inicio de LashingGuide (ES)',
      brandSub: 'MANUAL DE AMARRE DE CARGA',
      navLabel: 'Navegación principal',
      mobileNavLabel: 'Navegación móvil',
      menuToggle: 'Abrir o cerrar menú de navegación',
      home: 'Inicio',
      guides: 'Guías',
      standards: 'Normas',
      glossary: 'Glosario',
      calculators: 'Conversor',
      about: 'Acerca de',
      cta: 'Conversor daN',
      footerDesc:
        'Base de conocimiento independiente sobre amarre de carga, mantenida por especialistas con más de diez años en sujeción de cargas. No vendemos cinchas aquí.',
      footerCol1: 'Guías',
      footerCol2: 'Herramientas y Glosario',
      footerCol3: 'Referencia',
      footerGuide1: 'LC vs WLL explicado',
      footerGuide2: 'Todas las guías (ES)',
      footerStd1: 'Glosario técnico (ES)',
      footerStd2: 'Conversor daN (ES)',
      footerStd3: 'Norma EN 12195-2 (EN)',
      footerAbout: 'Metodología y verificación (EN)',
      footerBottomLeft:
        'LashingGuide.com — Referencia neutra de amarre de carga',
      footerBottomRight: 'Editorial y correcciones:',
    },
    article: {
      home: 'Inicio',
      checkedAgainst: 'Verificado según',
      read: 'de lectura',
      unit: 'Unidad unificada:',
      editorial: 'Equipo LashingGuide',
      editorialLabel: 'Redacción:',
      directAria: 'Respuesta directa y datos clave',
      directTitle: 'Respuesta directa · Datos clave',
      verifiedBadge: 'Resumen verificado',
      faqTitle: 'Preguntas frecuentes',
      relatedTitle: 'Guías y herramientas relacionadas',
      tocAria: 'Tabla de contenido y fórmulas rápidas',
      onThisPage: 'En esta página',
      refSheet: 'Tabla de referencia verificada',
      wllVsLc: 'WLL vs LC',
      identical: 'Idénticos',
      mbsRatio: 'Relación MBS',
      openConverter: 'Abrir conversor daN',
    },
    converter: {
      presetLabel: 'Valores típicos de LC:',
      stfPresetLabel: 'Niveles STF en 50 mm (LC 2,500 daN):',
      stfPresetNote: 'Referencia EN 12195-2 multi-fabricante: Estándar 300–450 daN · Ergo 500–600 daN · Alta precarga 900 daN. Prevalece la etiqueta cosida.',
      stfStdLabel: 'Estándar (300–450) · 350 daN',
      stfErgoLabel: 'Ergo (500–600) · 500 daN',
      stfHeavyLabel: 'Alta precarga · 900 daN',
      stfStdNote: 'Seleccionado: Trinquete estándar de 50 mm (rango 300–450 daN; valor representativo 350 daN). La LC sigue siendo 2,500 daN.',
      stfErgoNote: 'Seleccionado: Trinquete Ergo de palanca larga de 50 mm (rango 500–600 daN; valor representativo 500 daN). La LC sigue siendo 2,500 daN.',
      stfHeavyNote: 'Seleccionado: Trinquete pesado de alta precarga de 50 mm (referencia 900 daN). La LC sigue siendo 2,500 daN.',
      kgfLabel: 'kgf (kilogramo-fuerza)',
      lbfLabel: 'lbf (libra-fuerza)',
      verifiedBasis: 'Base verificada:',
      example: 'Ejemplo:',
      disclaimer:
        'Solo conversión de unidades — no planifica la carga. Planifique con LC (2:1 EN) o WLL (3:1 WSTDA), nunca con MBS. En etiquetas azules EN 12195-2, 5,000 daN es LC en lazo (2 × 2,500 daN), no MBS.',
    },
    glossary: {
      referenceLabel: 'Referencia:',
      categoryLabel: 'Categoría:',
      directDefTitle: 'Definición directa',
      whyHeadingPrefix: '1. Por qué',
      whyHeadingSuffix: 'importa en compras e inspección',
      mistakeHeading: '2. Error común de compradores y operadores',
      mistakeCalloutHead: 'Precaución en compras y campo',
      typicalHeading: '3. Valor típico de referencia',
      typicalLabel: 'Especificación típica',
      relatedTitle: 'Términos relacionados',
      tocWhy: '1. Importancia en compras',
      tocMistake: '2. Error común',
      tocTypical: '3. Valor típico',
    },
  },
};

export function getUi(lang: Locale = 'en'): UiDictionary {
  return uiDict[lang] ?? uiDict.en;
}
