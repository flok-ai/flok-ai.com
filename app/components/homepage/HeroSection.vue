<script setup lang="ts">
import type { Collections } from '@nuxt/content';

defineProps<{ hero: Collections['homepage']['hero'] }>();
</script>

<template>
  <section class="hero page-shell" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow">
        <span class="square-dot" /> {{ hero.eyebrow }}
      </p>
      <h1 id="hero-title">
        {{ hero.heading[0] }}<br><span>{{ hero.heading[1] }}</span>
      </h1>
      <p class="hero-description">
        {{ hero.description[0] }}<br class="desktop-break"> {{ hero.description[1] }}<br class="desktop-break"> {{ hero.description[2] }}
      </p>
      <div class="hero-actions">
        <UiButton as-child size="hero">
          <a :href="hero.workflowLink.href">
            {{ hero.workflowLink.label }} <span class="inline-flex size-5 shrink-0 items-center justify-center text-lg leading-none font-normal" aria-hidden="true">↓</span>
          </a>
        </UiButton>
        <UiButton
          as-child
          variant="outline"
          size="hero"
        >
          <NuxtLink :to="hero.githubLink.href" target="_blank">
            {{ hero.githubLink.label }} <span class="inline-flex size-5 shrink-0 items-center justify-center text-lg leading-none font-normal" aria-hidden="true">↗</span>
          </NuxtLink>
        </UiButton>
      </div>
    </div>
    <div class="hero-art" :aria-label="hero.artwork.description" role="img">
      <img
        class="flock-image"
        src="/images/flock.png"
        alt=""
        width="1280"
        height="1280"
        fetchpriority="high"
      >
      <div class="art-label art-label-top" aria-hidden="true">
        <span class="square-dot" /> {{ hero.artwork.topLabel }}
      </div>
      <div class="art-label art-label-bottom" aria-hidden="true">
        {{ hero.artwork.bottomLabel }}<span class="label-arrow">↗</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-actions {
  flex-wrap: wrap;
}
</style>
