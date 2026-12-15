import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	features: defineCollection({
		loader: glob({ pattern: '*.md', base: './src/content/features' }),
		schema: ({ image }) =>
			z.object({
				order: z.number(),
				nav: z.string(),
				title: z.string(),
				seoTitle: z.string().max(60),
				description: z.string().max(160),
				summary: z.string(),
				doc: z.string(),
				docLabel: z.string(),
				shot: image().optional(),
				shotAlt: z.string().optional(),
			}),
	}),
};
