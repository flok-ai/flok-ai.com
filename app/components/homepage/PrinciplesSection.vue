<script setup lang="ts">
import type { Collections } from '@nuxt/content';

defineProps<{ principles: Collections['principles'] }>();
</script>

<template>
  <section id="principles" class="page-shell grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.3fr] md:gap-14 lg:gap-24" aria-labelledby="principles-title">
    <div>
      <p class="eyebrow">
        {{ principles.eyebrow }}
      </p>
      <h2 id="principles-title" class="section-title mb-6">
        {{ principles.heading[0] }}<br class="max-md:hidden">{{ principles.heading[1] }}
      </h2>
      <p class="section-copy max-w-72 max-md:max-w-sm">
        {{ principles.introduction }}
      </p>
      <UiButton
        as-child
        variant="outline"
        size="action"
        class="mt-2"
      >
        <NuxtLink :to="principles.articleLink.href" target="_blank">
          {{ principles.articleLink.label }} <span aria-hidden="true">↗</span>
        </NuxtLink>
      </UiButton>
    </div>
    <div class="border-0 border-t border-solid border-border">
      <article v-for="(item, index) in principles.items" :key="item.title" class="flex gap-6 border-0 border-b border-solid border-border py-6 max-md:gap-5 max-md:py-5">
        <span class="pt-1.5 font-mono text-2xs text-accent">{{ String(index + 1).padStart(2, '0') }}</span>
        <div>
          <h3 class="m-0 mb-3 text-xl font-medium tracking-tight max-md:text-lg">
            {{ item.title }}
          </h3>
          <p class="m-0 max-w-sm text-xs/relaxed text-muted-foreground">
            {{ item.description }}
          </p>
        </div>
        <span class="ml-auto text-2xl text-accent" aria-hidden="true">{{ item.glyph }}</span>
      </article>
    </div>
  </section>
</template>
