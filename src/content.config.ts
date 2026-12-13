import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    readTime: z.string().default('5 min read'),
    project: z.string().optional(),
    published: z.boolean().default(false),
    specs: z
      .array(
        z.object({
          label: z.string(),
          detail: z.string(),
        }),
      )
      .default([]),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    game: z.string(),
    kind: z.enum(['privacy', 'terms']),
    noindex: z.boolean().default(false),
  }),
});

export const collections = { journal, legal };
