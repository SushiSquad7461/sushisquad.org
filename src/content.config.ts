import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const sponsors = defineCollection({
  loader: file('src/data/sponsors.yaml'),
  schema: z.object({
    name: z.string(),
    tier: z.enum(['terabyte', 'gigabyte', 'megabyte']),
    url: z.url(),
    logo: z.string(),
    /** Show the name under the logo, for logos that don't spell it out. */
    showName: z.boolean().default(false),
    active: z.boolean().default(true),
  }),
});

const history = defineCollection({
  loader: file('src/data/history.yaml'),
  schema: z.object({
    title: z.string(),
    year: z.number().int(),
    offseason: z.boolean().default(false),
    robot: z.string().optional(),
    meaning: z.string().optional(),
    highlight: z.string().optional(),
    code: z.string().optional(),
    awards: z.array(z.string()).default([]),
    body: z.string().optional(),
    results: z.array(z.object({ event: z.string(), result: z.string() })).default([]),
  }),
});

export const collections = { sponsors, history };
