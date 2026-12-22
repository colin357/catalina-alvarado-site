import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const schema = z.object({
  title: z.string(),          // The H1, phrased the way people ask it
  short: z.string(),          // Link label
  description: z.string().max(165),
  answer: z.string(),         // 40–70 words, stands alone when quoted
  ask: z.string(),            // Catalina's reflective question
  updated: z.coerce.date(),
  order: z.number(),
  group: z.string().optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  sources: z.array(z.object({ name: z.string(), url: z.url() })),
  related: z.array(z.string()).default([]),
});
export const collections = {
  questions: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/questions' }), schema }),
  loans: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/loans' }), schema }),
};
