export interface GlossaryEsFaq {
  q: string;
  a: string;
}

export interface GlossaryEsItem {
  slug: string;
  term: string;
  abbr: string;
  category: string;
  standardRef: string;
  shortDef: string;
  whyItMatters: string;
  commonMistake: string;
  typicalValue: string;
  relatedSlugs: string[];
  faqs: GlossaryEsFaq[];
}

export const glossaryEsItems: GlossaryEsItem[] = [
  {
    slug: 'lc',
    term: 'Capacidad de Amarre (LC — Lashing Capacity)',
    abbr: 'LC',
    category: 'Clasificaciones',
    standardRef: 'EN 12195-2',
    shortDef:
      'La Capacidad de Amarre (LC, Lashing Capacity) es la fuerza de tracción máxima admisible, expresada en decanewtons (daN), que un conjunto de cinta de amarre puede soportar en tiro directo durante el transporte normal por carretera o marítimo según EN 12195-2, sin deformación permanente ni fallo estructural.',
    whyItMatters:
      'En compras internacionales e inspección de recepción, la LC es la clasificación principal impresa en la etiqueta azul cosida. Los compradores usan la LC para seleccionar cinchas según el peso de la carga y los cálculos de amarre directo de EN 12195-1. Recuerde que la LC aplica al conjunto completo: el componente más débil (cinta, trinquete o gancho) determina el valor certificado.',
    commonMistake:
      'Muchos compradores confunden la Capacidad de Amarre (LC) con el WLL de elevación y utilizan cinchas de trinquete para izar cargas con grúa. Las cintas EN 12195-2 están certificadas únicamente para sujeción de carga en transporte (factor 2:1), nunca para elevación vertical (EN 1492, factor 7:1).',
    typicalValue: '2,500 daN para cinta de poliéster de 50 mm (valor típico; prevalece la etiqueta cosida)',
    relatedSlugs: ['wll', 'mbs', 'stf'],
    faqs: [
      {
        q: '¿La LC se refiere a tiro directo o a configuración en U?',
        a: 'Bajo EN 12195-2, la LC impresa indica la fuerza máxima admisible en tiro directo de un solo ramal. Al rodear la carga en configuración en U, la sujeción efectiva depende de la fricción en las esquinas y el reparto de tensión, no simplemente de duplicar la LC.',
      },
      {
        q: '¿Qué ocurre si la etiqueta cosida con la LC falta o es ilegible?',
        a: 'Si la etiqueta de identificación está rota o no se puede leer, la cincha pierde su clasificación verificable y debe retirarse de servicio de inmediato.',
      },
    ],
  },
  {
    slug: 'wll',
    term: 'Límite de Carga de Trabajo (WLL — Working Load Limit)',
    abbr: 'WLL',
    category: 'Clasificaciones',
    standardRef: 'EN 12195-2',
    shortDef:
      'El Límite de Carga de Trabajo (WLL, Working Load Limit) es la fuerza operativa máxima permisible asignada a un componente o conjunto de sujeción en uso normal. Dentro de la norma europea EN 12195-2, representa exactamente el mismo valor numérico que la Capacidad de Amarre (LC) en tiro directo.',
    whyItMatters:
      'Las cadenas logísticas globales alternan entre terminología europea (LC) y norteamericana (WLL). Comprender que en EN 12195-2 ambos términos designan la misma capacidad nominal evita errores de especificación, pedidos duplicados y comparaciones incorrectas entre cotizaciones de proveedores.',
    commonMistake:
      'Tratar WLL y LC como dos capacidades distintas o asumir que el WLL ya incluye un margen adicional sobre la LC. En EN 12195-2 comparten el mismo número en tiro directo; superar ese límite compromete la integridad de herrajes y cinta.',
    typicalValue: '2,500 daN para cinta de poliéster de 50 mm (valor típico; prevalece la etiqueta cosida)',
    relatedSlugs: ['lc', 'mbs', 'shf'],
    faqs: [
      {
        q: '¿Existe alguna diferencia numérica entre WLL y LC en EN 12195-2?',
        a: 'No. En EN 12195-2 son dos denominaciones para exactamente la misma capacidad nominal en tiro recto, expresada normalmente en decanewtons (daN) en la etiqueta cosida.',
      },
      {
        q: '¿Se puede usar una cincha de trinquete para elevación si su WLL coincide con el peso?',
        a: 'No. Aunque la sigla WLL también existe en elevación, un conjunto de amarre certificado bajo EN 12195-2 tiene un factor de seguridad de 2:1 y jamás debe utilizarse para izaje suspendido.',
      },
    ],
  },
  {
    slug: 'mbs',
    term: 'Resistencia Mínima a la Rotura (MBS — Minimum Breaking Strength)',
    abbr: 'MBS',
    category: 'Clasificaciones',
    standardRef: 'EN 12195-2',
    shortDef:
      'La Resistencia Mínima a la Rotura (MBS, Minimum Breaking Strength) es la fuerza mínima de tracción, medida en decanewtons (daN), a la que falla un conjunto de amarre nuevo en un ensayo destructivo de laboratorio. Bajo EN 12195-2 equivale al doble de la Capacidad de Amarre (MBS = 2 × LC).',
    whyItMatters:
      'El MBS es la referencia principal para ensayos por lote en fábrica, certificación de terceros e inspecciones previas al embarque. Mientras que los operadores planifican con LC y STF, ingeniería y compras verifican el MBS en los certificados de prueba para comprobar la calidad de la costura, el hilo de poliéster y los ganchos forjados.',
    commonMistake:
      'Evaluar proveedores únicamente por la resistencia a la rotura de la cinta cruda sin coser, en lugar del MBS del conjunto terminado. Los patrones de costura y los herrajes pueden reducir la resistencia real por debajo de la cinta sola.',
    typicalValue: '5,000 daN para cinta de poliéster de 50 mm (valor típico; prevalece la etiqueta cosida)',
    relatedSlugs: ['lc', 'wll', 'stf'],
    faqs: [
      {
        q: '¿Cómo se calcula la MBS a partir de la LC?',
        a: 'Según EN 12195-2, la Resistencia Mínima a la Rotura es exactamente el doble de la Capacidad de Amarre (MBS = 2 × LC), estableciendo un factor de seguridad obligatorio de 2:1.',
      },
      {
        q: '¿Debe usarse la MBS como carga de trabajo en transporte?',
        a: 'Nunca. La MBS es únicamente un umbral destructivo de laboratorio para conjuntos nuevos. La planificación operativa siempre debe usar LC o STF.',
      },
    ],
  },
  {
    slug: 'stf',
    term: 'Fuerza de Tensión Estándar (STF — Standard Tension Force)',
    abbr: 'STF',
    category: 'Tensión y Fuerza',
    standardRef: 'EN 12195-2',
    shortDef:
      'La Fuerza de Tensión Estándar (STF, Standard Tension Force) es la fuerza de pretensión residual, expresada en decanewtons (daN), que permanece en la cinta después de tensar el trinquete con una Fuerza Manual Estándar (SHF) de 50 daN y soltar la palanca. Rige los cálculos de amarre por fricción.',
    whyItMatters:
      'En el amarre por fricción (superior o envolvente) bajo EN 12195-1, el STF —y no la LC— determina cuántas cinchas hacen falta para evitar que la carga se deslice. Un trinquete ergonómico o de mango largo con mayor STF incrementa la fuerza normal contra la plataforma y reduce el número total de cinchas necesarias.',
    commonMistake:
      'Comprar cinchas fijándose solo en una LC alta (por ejemplo 2,500 daN) e ignorando un STF bajo en la etiqueta. En amarre por fricción, una cincha con mucha LC pero bajo STF sigue exigiendo más unidades para cumplir la normativa.',
    typicalValue: '50 mm / LC 2,500 daN: 300–450 daN (estándar), 500–600 daN (Ergo), 900 daN (alta precarga) — prevalece la etiqueta cosida',
    relatedSlugs: ['shf', 'lc', 'wll'],
    faqs: [
      {
        q: '¿Por qué el STF es mucho menor que la LC?',
        a: 'El STF mide la pretensión real que un operario genera manualmente al accionar el trinquete con 50 daN de fuerza manual, mientras que la LC mide la tracción máxima que el conjunto soporta cuando la carga empuja contra él.',
      },
      {
        q: '¿Cómo se obtiene un STF más alto en cinchas de 50 mm?',
        a: 'Mediante trinquetes con palanca más larga, mayor número de dientes en el engranaje o diseño ergonómico de tiro inverso (Ergo), siempre respaldado por el STF certificado en la etiqueta.',
      },
    ],
  },
  {
    slug: 'shf',
    term: 'Fuerza Manual Estándar (SHF — Standard Hand Force)',
    abbr: 'SHF',
    category: 'Tensión y Fuerza',
    standardRef: 'EN 12195-2',
    shortDef:
      'La Fuerza Manual Estándar (SHF, Standard Hand Force) es la fuerza manual normalizada de 50 decanewtons (50 daN, aprox. 51 kgf) aplicada por un operario a la palanca del trinquete durante la certificación de laboratorio para medir la Fuerza de Tensión Estándar (STF) resultante según EN 12195-2.',
    whyItMatters:
      'La SHF establece una base ergonómica uniforme para comparar trinquetes de distintos fabricantes bajo condiciones idénticas. Para los responsables de seguridad y flotas, recuerda además que los conductores deben tensar a mano sin barras ni tubos de extensión, evitando deformar el trinquete o dañar la carga.',
    commonMistake:
      'Confundir el valor SHF (50 daN) impreso en la etiqueta con la fuerza de sujeción real sobre la carga. La SHF es solo la fuerza aplicada con la mano a la palanca; la tensión que queda en la cinta es el STF.',
    typicalValue: '50 daN (valor fijo universal en EN 12195-2)',
    relatedSlugs: ['stf', 'lc', 'mbs'],
    faqs: [
      {
        q: '¿La SHF es siempre 50 daN en etiquetas EN 12195-2?',
        a: 'Sí. Bajo EN 12195-2, la Fuerza Manual Estándar está fijada en 50 daN como entrada de ensayo universal para trinquetes manuales, independientemente del ancho o la LC de la cinta.',
      },
      {
        q: '¿Se puede usar un tubo metálico en la palanca para superar la SHF?',
        a: 'No. El uso de barras o tubos de extensión aplica una fuerza no controlada por encima de 50 daN y puede dañar los dientes del trinquete, el trinquete o el embalaje de la carga.',
      },
    ],
  },
];
