import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string() });

// Software projects: one Markdown file each. Body = "what I built".
// Italian files in src/content/progetti, English ones (same file names) in src/content/en/progetti.
const projectSchema = z.object({
  title: z.string(),
  order: z.number(),
  summary: z.string(),
  problem: z.string(),
  tech: z.array(z.string()),
  links: z.array(link).default([]),
  note: z.string().optional(),
});
const progetti = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/progetti' }),
  schema: projectSchema,
});
const projectsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/en/progetti' }),
  schema: projectSchema,
});

// Websites I built (clients' and my own): shown after software projects.
const clientSchema = ({ image }: SchemaContext) =>
  z.object({
    title: z.string(),
    order: z.number(),
    business: z.string(),
    work: z.string(),
    tech: z.array(z.string()),
    screenshot: image(),
    screenshotAlt: z.string(),
    url: z.string().optional(),
    // optional link to the full technical card on the same page
    detailUrl: z.string().optional(),
  });
const clienti = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/clienti' }),
  schema: clientSchema,
});
const clientsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/en/clienti' }),
  schema: clientSchema,
});

// Products: one Markdown file = one sales page at /<file-name>/.
const prodotti = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/prodotti' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    tagline: z.string(),
    status: z.enum(['in-arrivo', 'disponibile']),
    // listmonk list UUID for the "notify me" form (only while status is in-arrivo)
    listId: z.string().optional(),
  }),
});

// Blog (Italian only): one Markdown file = one article at /blog/<file-name>/.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }: SchemaContext) => z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    category: z.enum(['WordPress', 'E-commerce', 'Automazioni']),
    // preview image on the blog index (decorative there: the title sits next to it)
    cover: image(),
    // short keyword shown big on the generated card cover
    label: z.string().max(30),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { progetti, projectsEn, clienti, clientsEn, prodotti, blog };
