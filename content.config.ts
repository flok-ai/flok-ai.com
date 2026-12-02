import { defineCollection, defineContentConfig, z } from '@nuxt/content';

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
