import { defineCollection, defineContentConfig, z } from '@nuxt/content';
import { workflowSchema } from './app/features/workflow/content-schema';

const link = z.object({
  label: z.string(),
  href: z.string(),
});

export default defineContentConfig({
  collections: {
    homepage: defineCollection({
      type: 'page',
      source: 'index.md',
      schema: z.object({
        factoryField: z.object({
          eyebrow: z.string(),
          heading: z.string(),
          description: z.string(),
        }),
        hero: z.object({
          eyebrow: z.string(),
          heading: z.tuple([z.string(), z.string()]),
          description: z.tuple([
            z.string(),
            z.string(),
            z.string(),
          ]),
          workflowLink: link,
          githubLink: link,
          artwork: z.object({
            description: z.string(),
            topLabel: z.string(),
            bottomLabel: z.string(),
          }),
        }),
      }),
    }),
    workflow: defineCollection({
      type: 'data',
      source: 'homepage/workflow.yml',
      schema: workflowSchema,
    }),
    architecture: defineCollection({
      type: 'data',
      source: 'homepage/architecture.yml',
      schema: z.object({
        heading: z.string(),
        introduction: z.string(),
        currentStatus: z.string(),
        diagram: z.object({
          description: z.string(),
          linkLabel: z.string(),
        }),
        sequence: z.object({
          heading: z.string(),
          steps: z.array(z.string()).length(7),
        }),
        designLink: link,
      }),
    }),
    platformFeatures: defineCollection({
      type: 'data',
      source: 'homepage/features.yml',
      schema: z.object({
        heading: z.string(),
        introduction: z.string(),
        designLink: link,
        items: z.array(z.object({
          category: z.string(),
          title: z.string(),
          challenge: z.string(),
          solution: z.string(),
        })),
      }),
    }),
    principles: defineCollection({
      type: 'data',
      source: 'homepage/principles.md',
      schema: z.object({
        eyebrow: z.string(),
        heading: z.tuple([z.string(), z.string()]),
        introduction: z.string(),
        articleLink: link,
        items: z.array(z.object({
          title: z.string(),
          description: z.string(),
          glyph: z.string(),
        })),
      }),
    }),
  },
});
