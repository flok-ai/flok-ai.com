<script setup lang="ts">
import type { Collections } from '@nuxt/content';

defineProps<{ principles: Collections['principles'] }>();
</script>

<template>
  <section id="principles" class="page-shell grid grid-cols-1 gap-8 min-[761px]:grid-cols-[1fr_1.3fr] min-[761px]:gap-15 min-[1101px]:gap-24" aria-labelledby="principles-title">
    <div>
      <p class="eyebrow">
        {{ principles.eyebrow }}
      </p>
      <h2 id="principles-title" class="section-title mb-[23px]">
        {{ principles.heading[0] }}<br class="max-[761px]:hidden">{{ principles.heading[1] }}
      </h2>
      <p class="section-copy max-w-[280px] max-[761px]:max-w-[350px]">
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
      <article v-for="(item, index) in principles.items" :key="item.title" class="flex gap-[25px] border-0 border-b border-solid border-border py-[26px] max-[761px]:gap-5 max-[761px]:py-[22px]">
        <span class="pt-[5px] font-mono text-[10px] text-accent">{{ String(index + 1).padStart(2, '0') }}</span>
        <div>
          <h3 class="m-0 mb-[11px] text-[21px] font-medium tracking-[-0.5px] max-[761px]:text-[19px]">
            {{ item.title }}
          </h3>
          <p class="m-0 max-w-[340px] text-[13px] leading-[1.75] text-muted-foreground">
            {{ item.description }}
          </p>
        </div>
        <span class="ml-auto text-[25px] text-accent" aria-hidden="true">{{ item.glyph }}</span>
      </article>
    </div>
  </section>
</template>
