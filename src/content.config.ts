import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every guide is one markdown file in src/content/guides/.
// Monthly content runs add new files here.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    category: z.enum(['Cost guide', 'Comparison', 'How to choose', 'Codes & permits', 'Repair & maintenance', 'Styles']),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Short, plain-fact answer shown at the top of the page. AI tools and featured snippets quote this.
    quickAnswer: z.string(),
    // Related city directory slugs (from src/data/cities.json), optional.
    cities: z.array(z.string()).optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).min(1),
  }),
});

export const collections = { guides };
