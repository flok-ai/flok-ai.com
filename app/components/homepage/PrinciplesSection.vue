<script setup lang="ts">
import type { Collections } from '@nuxt/content';

defineProps<{ principles: Collections['principles'] }>();
</script>

<template>
  <section id="principles" class="principles-section shell" aria-labelledby="principles-title">
    <div class="principles-heading">
      <p class="eyebrow">
        {{ principles.eyebrow }}
      </p>
      <h2 id="principles-title">
        {{ principles.heading[0] }}<br>{{ principles.heading[1] }}
      </h2>
      <p>{{ principles.introduction }}</p>
      <a class="text-link" :href="principles.articleLink.href">{{ principles.articleLink.label }} <span aria-hidden="true">↗</span></a>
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
