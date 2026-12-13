import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    entryId: z.string().optional(),
    title: z.string(),
    metaTitle: z.string().optional(),
    description: z.string(),
    shortTitle: z.string(),
    category: z.string().default('Guide'),
    standardChecked: z.string().default('EN 12195-2'),
    readTime: z.string().default('6 min'),
    cardSummary: z.string().optional(),
    cardMeta: z.string().optional(),
    searchKeywords: z.string().optional(),
    directAnswers: z.array(z.string()).default([]),
    toc: z
      .array(
        z.object({
          id: z.string(),
          label: z.string(),
        })
      )
      .default([]),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    related: z
      .array(
        z.object({
          category: z.string(),
          title: z.string(),
          href: z.string(),
        })
      )
      .default([]),
    draft: z.boolean().default(false),
    publishedAt: z.string().optional(),
    updatedAt: z.string().optional(),
    publishAt: z.string().optional(),
  }),
});

const glossary = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/glossary' }),
  schema: z.object({
    entryId: z.string().optional(),
    slug: z.string(),
    term: z.string(),
    abbr: z.string().default(''),
    category: z.enum(['Ratings', 'Tension & Force', 'Methods', 'Hardware', 'US DOT / WSTDA', 'Rigging & Lifting']),
    standardRef: z.string(),
    shortDef: z.string(),
    whyItMatters: z.string(),
    commonMistake: z.string(),
    typicalValue: z.string(),
    relatedSlugs: z.array(z.string()).default([]),
    publishedAt: z.string().optional(),
    updatedAt: z.string().optional(),
    publishAt: z.string().optional(),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
  }),
});

const specs = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/specs' }),
  schema: z.object({
    entryId: z.string().optional(),
    slug: z.string(),
    type: z.enum(['sling', 'tiedown']),
    title: z.string(),
    description: z.string(),
    standardRef: z.string(),
    ratedCapacity: z.string(),
    breakingStrength: z.string(),
    directAnswer: z.string(),
    modeTable: z.array(
      z.object({
        headers: z.array(z.string()),
        rows: z.array(z.array(z.string())),
      })
    ),
    workedExample: z.string(),
    inspectionFocus: z.string(),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    publishedAt: z.string().optional(),
    updatedAt: z.string().optional(),
    publishAt: z.string().optional(),
  }),
});

export const collections = { guides, glossary, specs };
