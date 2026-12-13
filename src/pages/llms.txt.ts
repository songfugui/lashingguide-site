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
    `- [daN / N / kgf Force Unit Converter](${siteBase}/calculators/unit-converter/): Bidirectional converter anchored to exact SI newtons (1 daN = 10 N, 1 kgf = 9.80665 N).`,
    `- [EN 12195-2 Explained: Web Lashing Standard](${siteBase}/standards/en12195-2/): Guide to EN 12195-2 vs EN 12195-1 and blue label verification (LC, STF, SHF).`,
    `- [Cargo Lashing Guides Index](${siteBase}/guides/): Complete directory of verified engineering manuals and comparison charts.`,
    `- [Cargo Lashing Glossary](${siteBase}/glossary/): Standardized definitions for load ratings, tension forces, methods, and rigging hardware.`,
    `- [About & Editorial Methodology](${siteBase}/about/): Fact-checking rules, unit discipline, and editorial contact (contact@lashingguide.com).`,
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
