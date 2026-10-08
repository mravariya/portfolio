import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Super Flexible Blog Collection Schema
 * Users can simply create a markdown (.md) or MDX (.mdx) file with:
 * - title
 * - category
 * - subCategory (or sub_category)
 * - tags (array or comma-separated string)
 * - image (or coverImage / cover)
 * - date (or pubDate / publishDate)
 * All other fields are optional and have sensible defaults!
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    pubDate: z.coerce.date().optional(),
    publishDate: z.coerce.date().optional(),
    date: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default('General'),
    subCategory: z.string().optional().default(''),
    sub_category: z.string().optional(),
    tags: z.union([
      z.array(z.string()),
      z.string().transform(s => s.split(',').map(t => t.trim()).filter(Boolean))
    ]).default([]),
    image: z.string().optional().default(''),
    coverImage: z.string().optional(),
    cover: z.string().optional(),
    imageAlt: z.string().optional().default(''),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }).transform((data) => ({
    ...data,
    pubDate: data.pubDate || data.publishDate || data.date || new Date(),
    subCategory: data.subCategory || data.sub_category || '',
    image: data.image || data.coverImage || data.cover || '',
  })),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    category: z.string().default('Software Architecture'),
    technologies: z.array(z.string()).default([]),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    year: z.number().optional(),
    pubDate: z.coerce.date().optional(),
    date: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    pinned: z.boolean().default(false),
    packageNum: z.string().optional(),
    intensity: z.string().optional(),
    metric: z.string().optional(),
    metricColor: z.string().optional(),
    specs: z.array(z.string()).optional(),
    image: z.string().optional(),
  }).transform((data) => ({
    ...data,
    pubDate: data.pubDate || data.date || (data.year ? new Date(data.year, 5, 1) : new Date(2025, 0, 1)),
    pinned: data.pinned || data.featured || false,
    intensity: data.intensity || (data.pinned ? 'HIGH INTENSITY' : 'PRODUCTION READY'),
    metric: data.metric || 'v1.0',
    metricColor: data.metricColor || '#84cc16',
    packageNum: data.packageNum || 'BUILD',
  })),
});

const design = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/design' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    category: z.string().default('Design'),
    tools: z.array(z.string()).default([]),
    year: z.number().optional(),
    pubDate: z.coerce.date().optional(),
    date: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    pinned: z.boolean().default(false),
    heroSubtitle: z.string().optional(),
    badge: z.string().optional(),
    brickStyle: z.string().optional(),
    accent: z.string().optional(),
    image: z.string().optional(),
  }).transform((data) => ({
    ...data,
    pubDate: data.pubDate || data.date || (data.year ? new Date(data.year, 5, 1) : new Date(2025, 0, 1)),
    pinned: data.pinned || data.featured || false,
  })),
});

const education = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/education' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    curriculum: z.string().default('Cambridge International'),
    focusArea: z.string(),
    featured: z.boolean().default(false),
  }),
});

const policy = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/policy' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    institution: z.string().default('The Takshashila Institution'),
    tags: z.array(z.string()).default([]),
  }),
});

const forge = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/forge' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    kind: z.string().default('Experiment'),
    partner: z.string().optional(),
    status: z.string().default('Active'),
    year: z.number().optional(),
  }),
});

// Funish alias collection mapped to the forge/creative playground content
const funish = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/forge' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    kind: z.string().default('Experiment'),
    partner: z.string().optional(),
    status: z.string().default('Active'),
    year: z.number().optional(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    pubDate: z.coerce.date().optional(),
    publishDate: z.coerce.date().optional(),
    date: z.coerce.date().optional(),
    category: z.string().default('Education'),
    subCategory: z.string().optional().default('Pedagogy'),
    sub_category: z.string().optional(),
    tags: z.union([
      z.array(z.string()),
      z.string().transform(s => s.split(',').map(t => t.trim()).filter(Boolean))
    ]).default([]),
    image: z.string().optional().default(''),
    coverImage: z.string().optional(),
    cover: z.string().optional(),
    imageAlt: z.string().optional().default(''),
    featured: z.boolean().default(false),
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
  }).transform((data) => ({
    ...data,
    pubDate: data.pubDate || data.publishDate || data.date || new Date(),
    subCategory: data.subCategory || data.sub_category || 'Pedagogy',
    image: data.image || data.coverImage || data.cover || '/images/covers/editorial-1.svg',
    pinned: data.pinned || data.featured || false,
  })),
});

const findings = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/findings' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    pubDate: z.coerce.date().optional(),
    publishDate: z.coerce.date().optional(),
    date: z.coerce.date().optional(),
    year: z.number().optional(),
    category: z.string().default('Fieldwork'),
    subCategory: z.string().optional().default('Prototyping'),
    sub_category: z.string().optional(),
    tags: z.union([
      z.array(z.string()),
      z.string().transform(s => s.split(',').map(t => t.trim()).filter(Boolean))
    ]).default([]),
    image: z.string().optional().default(''),
    coverImage: z.string().optional(),
    cover: z.string().optional(),
    imageAlt: z.string().optional().default(''),
    status: z.string().default('Active'),
    partner: z.string().optional(),
    featured: z.boolean().default(false),
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
  }).transform((data) => ({
    ...data,
    pubDate: data.pubDate || data.publishDate || data.date || (data.year ? new Date(data.year, 0, 1) : new Date()),
    subCategory: data.subCategory || data.sub_category || 'Prototyping',
    image: data.image || data.coverImage || data.cover || '/images/covers/editorial-2.svg',
    pinned: data.pinned || data.featured || false,
  })),
});

export const collections = {
  blog,
  articles,
  findings,
  projects,
  design,
  education,
  policy,
  forge,
  funish,
};
