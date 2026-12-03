<script setup lang="ts">
import type { Collections } from '@nuxt/content';

defineProps<{ principles: Collections['principles'] }>();
</script>

<template>
  <section id="principles" class="principles-section page-shell grid grid-cols-1 gap-8 min-[761px]:grid-cols-[1fr_1.3fr] min-[761px]:gap-15 min-[1101px]:gap-24" aria-labelledby="principles-title">
    <div class="principles-heading">
      <p class="eyebrow">
        {{ principles.eyebrow }}
      </p>
      <h2 id="principles-title">
        {{ principles.heading[0] }}<br>{{ principles.heading[1] }}
      </h2>
      <p>{{ principles.introduction }}</p>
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
    <div class="principles-list">
      <article v-for="(item, index) in principles.items" :key="item.title">
        <span class="principle-index">{{ String(index + 1).padStart(2, '0') }}</span>
        <div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </div>
        <span class="principle-glyph" aria-hidden="true">{{ item.glyph }}</span>
      </article>
    </div>
  </section>
</template>
