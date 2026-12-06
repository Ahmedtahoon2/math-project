import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const modules = defineCollection({
  loader: glob({ pattern: 'part-*.md', base: './src/content/modules' }),
});

export const collections = { modules };
