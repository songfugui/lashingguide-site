import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublished } from '../lib/publish';

const siteBase = 'https://lashingguide.com';

const builtInGuides = [
  {
    title: 'Lashing Capacity (LC) vs Working Load Limit (WLL): What\'s the Difference?',
    url: `${siteBase}/guides/lashing-capacity-vs-wll/`,
    description:
      'Why WLL and LC denote the same straight-pull rating in EN 12195-2, how the 2:1 safety factor links LC to lab MBS, and common quoting mistakes.',
  },
  {
    title: 'How to Choose the Right Tie-Down Strap (Buyer Checklist)',
    url: `${siteBase}/guides/how-to-choose-tie-down-strap/`,
    description:
      'Step-by-step procurement workflow: define cargo and anchors, calculate required LC, match width and fittings, and verify sewn-in labels.',
  },
  {
    title: 'EN 12195-1 Load Securing Calculation Guide: Frictional vs Direct Lashing',
    url: `${siteBase}/guides/en-12195-1-lashing-calculation/`,
    description:
      'Engineering guide comparing frictional top-over vs direct lashing formulas, STF vs LC, anti-slip mats, and worked 10,000 kg daN examples.',
  },
];

export const GET: APIRoute = async () => {
  const guideEntries = await getCollection('guides', ({ data }) => isPublished(data));
  const glossaryEntries = await getCollection('glossary', ({ data }) => isPublished(data));
  const specEntries = await getCollection('specs', ({ data }) => isPublished(data));

  guideEntries.sort((a, b) => (a.data.entryId || a.id).localeCompare(b.data.entryId || b.id));
  glossaryEntries.sort((a, b) => a.data.slug.localeCompare(b.data.slug));
  specEntries.sort((a, b) => (a.data.entryId || a.id).localeCompare(b.data.entryId || b.id));

  const lines: string[] = [
    '# LashingGuide',
    '',
    '> Independent B2B engineering handbook for cargo securement, tie-down straps, lifting slings, and force unit conversion across European (EN 12195, EN 1492, EN 818), North American (FMCSA 49 CFR Part 393, WSTDA T-1, ASME B30.9), Australian (NTC / AS/NZS 4380), and maritime (IMO/ILO/UNECE CTU Code) standards.',
    '',
    '## Core Standards, Tools & Methodology',
    '',
    `- [LashingGuide Home](${siteBase}/): Independent cargo lashing handbook portal with interactive EN 12195-2 blue label inspector, search, and unit converter.`,
    `- [Standards Library](${siteBase}/standards/): Directory of European, North American, Australian, and maritime cargo securement standards.`,
    `- [Calculators & Spec Sheets Index](${siteBase}/calculators/): Index of the force unit converter and all 20 high-frequency sling and tie-down spec sheets.`,
    `- [daN / N / kgf Force Unit Converter](${siteBase}/calculators/unit-converter/): Bidirectional converter anchored to exact SI newtons (1 daN = 10 N, 1 kgf = 9.80665 N).`,
    `- [EN 12195-2 Explained: Web Lashing Standard](${siteBase}/standards/en12195-2/): Guide to EN 12195-2 vs EN 12195-1 and blue label verification (LC, STF, SHF).`,
    `- [EN 12195-1 Explained: Road Cargo Securing Calculation Standard](${siteBase}/standards/en12195-1/): Road acceleration coefficients (0.8g / 0.5g), dynamic friction (μ_D = 0.75 × μ), and STF vs LC scope.`,
    `- [EN 1492-1 Explained: Flat Webbing Lifting Sling Standard](${siteBase}/standards/en1492-1/): Mandatory 7:1 safety factor, CE mark, webbing tonnage vs label polymer colors, and 5 hitch mode multipliers.`,
    `- [FMCSA 49 CFR Part 393 Explained: US DOT Cargo Securement Rules](${siteBase}/standards/fmcsa-393/): Statutory 0.8g / 0.5g limits, 50% Aggregate WLL rule, unmarked strap defaults, and commodity rules.`,
    `- [Cargo Lashing Guides Index](${siteBase}/guides/): Complete directory of verified engineering manuals and comparison charts.`,
    `- [Cargo Lashing Glossary](${siteBase}/glossary/): Standardized definitions for load ratings, tension forces, methods, and rigging hardware.`,
    `- [About & Editorial Methodology](${siteBase}/about/): Fact-checking rules, unit discipline, and editorial contact (contact@lashingguide.com).`,
    '',
    '## Español (ES)',
    '',
    `- [LashingGuide en Español](${siteBase}/es/): Portal técnico en español sobre amarre de carga, etiquetas EN 12195-2 y conversión de fuerza.`,
    `- [Guías de Amarre de Carga](${siteBase}/es/guides/): Índice de guías técnicas verificadas en español.`,
    `- [LC vs WLL: ¿Cuál es la diferencia?](${siteBase}/es/guides/lashing-capacity-vs-wll/): Guía sobre Capacidad de Amarre (LC), WLL, MBS y factor de seguridad 2:1 bajo EN 12195-2.`,
    `- [Glosario de Amarre de Carga](${siteBase}/es/glossary/): Definiciones técnicas en español de los términos esenciales de EN 12195-2.`,
    `- [LC — Capacidad de Amarre](${siteBase}/es/glossary/lc/): Definición y criterios de uso de Lashing Capacity (LC).`,
    `- [WLL — Límite de Carga de Trabajo](${siteBase}/es/glossary/wll/): Definición y equivalencia de WLL frente a LC en EN 12195-2.`,
    `- [MBS — Resistencia Mínima a la Rotura](${siteBase}/es/glossary/mbs/): Definición de Minimum Breaking Strength y factor 2:1.`,
    `- [STF — Fuerza de Tensión Estándar](${siteBase}/es/glossary/stf/): Definición de Standard Tension Force y niveles de trinquete de 50 mm.`,
    `- [SHF — Fuerza Manual Estándar](${siteBase}/es/glossary/shf/): Definición de Standard Hand Force (50 daN) en ensayos EN 12195-2.`,
    `- [Conversor de Fuerza daN / N / kgf / lbf](${siteBase}/es/calculators/unit-converter/): Conversor bidireccional de unidades de fuerza anclado a newtons (N).`,
    '',
    '## Engineering Guides & Manuals',
    '',
    ...builtInGuides.map((g) => `- [${g.title}](${g.url}): ${g.description}`),
    ...guideEntries.map(
      (g) => `- [${g.data.title}](${siteBase}/guides/${g.id}/): ${g.data.description}`
    ),
    '',
    '## Engineering Glossary Terms',
    '',
    ...glossaryEntries.map(
      (t) =>
        `- [${t.data.term}](${siteBase}/glossary/${t.data.slug}/) (${t.data.standardRef}): ${t.data.shortDef}`
    ),
    '',
    '## High-Frequency Spec Calculators',
    '',
    ...specEntries.map(
      (s) =>
        `- [${s.data.title}](${siteBase}/calculators/${s.data.slug}/) (${s.data.ratedCapacity}): ${s.data.description}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
