import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Each case study is one Markdown file in src/content/work/.
// To add a project, copy src/content/work/_template.md, rename it, and fill it in.
const work = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.enum(['Professional', 'Personal', 'Hackathon']),
    status: z.enum(['Shipped', 'In progress', 'Planned', 'Prototype']),
    period: z.string().optional(),
    role: z.string().optional(),
    platform: z.string().optional(),
    stack: z.array(z.string()).default([]),
    outcome: z.string().optional(),
    links: z
      .array(z.object({ label: z.string(), href: z.string() }))
      .default([]),
    logo: z.string().optional(),   // path under /public, e.g. /logos/liaisa.svg
    tone: z.string().optional(),   // brand colour for the project card
    order: z.number().default(100),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work };
