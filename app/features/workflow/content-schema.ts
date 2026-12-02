import { z } from '@nuxt/content';

const stage = z.object({
  name: z.string(),
  role: z.string(),
  caption: z.string(),
  state: z.string(),
  kicker: z.string(),
  title: z.string(),
  body: z.string(),
  artifact: z.object({
    type: z.string(),
    file: z.string(),
    lines: z.array(z.string()).min(1),
    footer: z.string(),
  }),
  status: z.string(),
});

export const workflowSchema = z.object({
  stages: z.object({
    define: stage,
    build: stage,
    verify: stage,
    review: stage,
    merge: stage,
  }).strict(),
});
