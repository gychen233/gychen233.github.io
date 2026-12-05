import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entry = z.object({
  title: z.string(),
  description: z.string(),
  date: z.string().date(),
  lang: z.enum(['en', 'zh-Hans', 'zh-Hant']).default('en'),
  sample: z.boolean().default(false),
});

export const collections = {
  projects: defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
    schema: entry.extend({
      category: z.string(),
      featured: z.boolean().default(false),
    }),
  }),
  blog: defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
    schema: entry,
  }),
};
