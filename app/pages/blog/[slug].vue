<script setup lang="ts">
import type { MinimarkNode } from '@nuxt/content';
import BlogAgentBoundaries from '~/components/BlogAgentBoundaries.vue';
import BlogProsePre from '~/components/BlogProsePre.vue';
import BlogProseTable from '~/components/BlogProseTable.vue';
import TwoModesDiagram from '~/components/homepage/TwoModesDiagram.vue';

defineOptions({ name: 'BlogArticlePage' });
definePageMeta({ key: route => route.path });

const path = useRoute().path.replace(/\/+$/, '');
const { data: post, error } = await useAsyncData(`blog-post:${path}`, () =>
  queryCollection('blog').path(path).first(),
);

if (error.value) {
  throw error.value;
}

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true,
  });
}

function proseText (nodes: MinimarkNode[]): string {
  return nodes.map((node) => {
    if (typeof node === 'string') {
      return node;
    }
    const tag = node[0];
    const children = node.slice(2) as MinimarkNode[];
    return tag === 'pre' ? '' : proseText(children);
  }).join(' ');
}

const readingMinutes = computed(() => {
  const words = proseText(post.value?.body.value ?? []).match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 225));
});

const headings = computed(() => post.value?.body.toc?.links ?? []);

useSeoMeta({
  title: () => `${post.value?.title} | Flok`,
  description: () => post.value?.description,
});
</script>

<template>
  <ContentPage v-if="post" :title="post.title" centered>
    <template #before-title>
      <nav class="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <NuxtLink class="hover:text-accent" to="/blog">
          Blog
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink class="capitalize hover:text-accent" :to="`/blog/${post.category}`">
          {{ post.category }}
        </NuxtLink>
      </nav>
    </template>
    <template #after-title>
      <p v-if="post.description" class="my-3 text-2xl text-muted-foreground">
        {{ post.description }}
      </p>
      <div class="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
        <div class="flex flex-wrap items-center gap-x-2">
          <img
            src="/images/julie-ng-avatar.jpg"
            width="24"
            height="24"
            alt=""
            class="size-6 shrink-0 rounded-full object-cover"
          >
          <span class="font-medium">Julie Ng</span>
          <span>Founder, flok</span>
        </div>
        <span class="max-sm:hidden" aria-hidden="true">·</span>
        <div class="inline-flex items-center gap-2">
          <time :datetime="post.date">{{ formatBlogDate(post.date) }}</time>
          <span aria-hidden="true">·</span>
          <span>{{ readingMinutes }} min read</span>
        </div>
      </div>
    </template>
    <BlogTableOfContents :headings="headings" />
    <ContentRenderer
      :value="post"
      :components="{ 'agent-boundaries': BlogAgentBoundaries, 'pre': BlogProsePre, 'table': BlogProseTable, 'two-modes-diagram': TwoModesDiagram }"
      class="[&_figure]:mx-auto [&_figure]:my-8 [&_figure>svg]:mx-auto [&_figcaption]:mt-3 [&_figcaption]:text-center [&_figcaption]:text-sm [&_figcaption]:text-muted-foreground [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-factory"
    />
  </ContentPage>
</template>
