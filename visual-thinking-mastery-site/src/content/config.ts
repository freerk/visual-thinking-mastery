import { defineCollection, z } from 'astro:content';

const lessonCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    lessonNumber: z.number(),
    step: z.string(),
    pageNumber: z.number(),
    totalPages: z.number(),
    pageType: z.enum(['overview', 'theory', 'practice', 'ai-tools', 'checklist', 'reference']),
    timeEstimate: z.number(),
    description: z.string(),
    learningObjectives: z.array(z.string()).optional(),
    prerequisites: z.array(z.string()).optional(),
  }),
});

const advancedCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    pageNumber: z.number(),
    totalPages: z.number(),
    timeEstimate: z.number(),
    description: z.string(),
    prerequisites: z.array(z.string()),
  }),
});

const toolkitCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.enum(['vocabulary', 'prompts', 'templates', 'workflow', 'tracking']),
    description: z.string(),
    downloadable: z.boolean().optional(),
  }),
});

const referenceCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.string(),
    description: z.string(),
  }),
});

export const collections = {
  lessons: lessonCollection,
  advanced: advancedCollection,
  toolkit: toolkitCollection,
  reference: referenceCollection,
};
