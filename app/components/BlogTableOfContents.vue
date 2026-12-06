<script setup lang="ts">
import type { TocLink } from '@nuxt/content';

defineProps<{ headings: TocLink[] }>();
</script>

<template>
  <nav v-if="headings.length" class="my-8 border-0 border-l border-solid border-border pl-4 text-sm" aria-label="On this page">
    <p class="m-0 font-semibold text-factory">
      On this page
    </p>
    <ul class="mt-2 mb-0 list-none space-y-1 p-0">
      <li v-for="heading in headings" :key="heading.id">
        <a :href="`#${heading.id}`">{{ heading.text }}</a>
        <ul v-if="heading.children?.length" class="mt-1 mb-0 list-none space-y-1 pl-4">
          <li v-for="child in heading.children" :key="child.id">
            <a :href="`#${child.id}`">{{ child.text }}</a>
          </li>
        </ul>
      </li>
    </ul>
  </nav>
</template>
