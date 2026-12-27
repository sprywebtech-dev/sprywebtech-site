import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Project Portfolio: one Markdown file per client website (src/content/projects).
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      metaTitle: z.string().optional(),
      description: z.string().optional(),
      category: z.string().default(''),
      websiteUrl: z.string().default(''),
      websiteLabel: z.string().default(''),
      imageLink: z.string().optional(),
      features: z.array(z.string()).default([]),
      image: image(),
      imageAlt: z.string(),
      /** Optional different image/alt/link text for the portfolio cards. */
      cardImage: image().optional(),
      cardImageAlt: z.string().optional(),
      cardUrlText: z.string().optional(),
      /** Short summary shown beside the page title. The Markdown body is the full case study. */
      intro: z.string().optional(),
      /** Date the case study text was last revised (used in the page schema). */
      updated: z.coerce.date().optional(),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      /** Phone screenshots, 390 x 844 at 2x. */
      phones: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      phonesHeading: z.string().optional(),
      phonesText: z.string().optional(),
      faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      related: z.array(z.string()).default([]),
    }),
});

// Published articles (src/content/blog). Use .mdx when a post needs a component.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: z.string().default('Doug Morris'),
      metaTitle: z.string().optional(),
      description: z.string().optional(),
      draft: z.boolean().default(false),
      categories: z.array(z.object({ name: z.string(), slug: z.string() })).default([]),
      tags: z.array(z.string()).default([]),
      image: image().optional(),
      imageAlt: z.string().optional(),
      excerpt: z.string().optional(),
      cardExcerpt: z.string().optional(),
    }),
});

export const collections = { projects, blog };
