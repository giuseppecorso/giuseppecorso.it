import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ERROR_GROUPS, PS_ERROR_GROUPS } from './errori';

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
    // pencil illustration: card preview, top of the article, social preview
    cover: image(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
  }),
});

// Error libraries (Italian only): one Markdown file = one page at /errori-<platform>/<file-name>/.
// The body follows a fixed outline: what it means, causes, how to fix.
const errorSchema = <T extends readonly [string, ...string[]]>(groups: T) =>
  z.object({
    // the message as people type it into Google
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    group: z.enum(groups),
    order: z.number(),
    // one line shown under the title and in the index
    summary: z.string(),
    // other wordings of the same message (other translations, English original)
    variants: z.array(z.string()).default([]),
    sources: z.array(link).default([]),
    updated: z.coerce.date(),
  });
const errori = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/errori' }),
  schema: errorSchema(ERROR_GROUPS),
});
const erroriPrestashop = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/errori-prestashop' }),
  schema: errorSchema(PS_ERROR_GROUPS),
});

export const collections = { progetti, projectsEn, clienti, clientsEn, prodotti, blog, errori, erroriPrestashop };
