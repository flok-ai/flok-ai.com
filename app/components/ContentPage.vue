<script setup lang="ts">
defineProps<{
  title: string
  lang?: string
  centered?: boolean
}>();
</script>

<template>
  <div class="page-shell py-12 md:py-18">
    <article :lang="lang" class="max-w-3xl" :class="{ 'mx-auto': centered }">
      <slot name="before-title" />
      <h1 class="section-title">
        {{ title }}
      </h1>
      <slot name="after-title" />
      <div class="mt-8 text-base/relaxed text-slate-700 wrap-break-word [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-factory">
        <slot />
      </div>
    </article>
  </div>
</template>
