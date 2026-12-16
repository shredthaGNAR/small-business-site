import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cases = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    /** How the client is described on the site, for example "A 140-person food wholesaler". */
    client: z.string(),
    sector: z.string(),
    /** One sentence, shown on the cards that link to the case study. */
    summary: z.string(),
    /** Ids of the services from `src/content/services.ts` that were used. */
    services: z.array(z.string()),
    duration: z.string(),
    year: z.number(),
    /** Lower numbers are shown first. */
    order: z.number(),
    metrics: z
      .array(
        z.object({
          label: z.string(),
          /** The situation before the work, if a single figure exists for it. */
          before: z.string().optional(),
          after: z.string(),
        }),
      )
      .min(1),
    quote: z.object({
      text: z.string(),
      name: z.string(),
      role: z.string(),
    }),
  }),
});

export const collections = { cases };
