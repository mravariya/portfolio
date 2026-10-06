import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      'Education',
      'Computer Science',
      'AI',
      'Technology',
      'Public Policy',
      'Learning Design'
    ]),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    technologies: z.array(z.string()),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    year: z.number().optional(),
    featured: z.boolean().default(false),
  }),
});

const design = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/design' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    tools: z.array(z.string()).default([]),
    year: z.number().optional(),
    featured: z.boolean().default(false),
  }),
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
    kind: z.enum(['Hackathon', 'Mentoring', 'Prototype', 'Experiment', 'Hardware', 'Workshop']),
    partner: z.string().optional(),
    status: z.enum(['Active', 'Prototype', 'Concluded', 'Exploration']),
    year: z.number().optional(),
  }),
});

export const collections = {
  blog,
  projects,
  design,
  education,
  policy,
  forge,
};

