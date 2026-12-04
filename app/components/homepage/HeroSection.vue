<script setup lang="ts">
import type { Collections } from '@nuxt/content';

defineProps<{ hero: Collections['homepage']['hero'] }>();
</script>

<template>
  <div class="dark:bg-linear-to-b dark:from-slate-800 dark:to-factory">
    <section
      class="page-shell grid grid-cols-[1.15fr_1fr] items-center gap-8 pt-18 pb-20
      2xl:py-22
      max-md:grid-cols-1 max-md:gap-10 max-md:py-11"
      aria-labelledby="hero-title"
    >
      <div>
        <h1
          id="hero-title"
          class="m-0 mb-8 text-[clamp(4.125rem,6.5vw,5.75rem)] leading-none font-semibold tracking-tighter
          max-[1101px]:text-7xl/none
          max-md:text-[clamp(3.5625rem,10vw,4.6875rem)]"
        >
          {{ hero.heading[0] }}<br><span class="text-accent">{{ hero.heading[1] }}</span>
        </h1>
        <p class="m-0 mb-8 text-lg/relaxed text-muted-foreground max-[1101px]:text-base/relaxed max-md:max-w-md">
          {{ hero.description[0] }}<br class="max-[1101px]:hidden"> {{ hero.description[1] }}<br class="max-[1101px]:hidden"> {{ hero.description[2] }}
        </p>
        <UiButton
          as-child
          variant="highlight"
          size="action"
          class="min-h-13 px-5"
        >
          <a :href="hero.architectureLink.href">
            {{ hero.architectureLink.label }} <span class="inline-flex size-5 shrink-0 items-center justify-center text-lg leading-none font-normal" aria-hidden="true">↓</span>
          </a>
        </UiButton>
      </div>
      <HomepageTwoModesDiagram />
    </section>
  </div>
</template>
