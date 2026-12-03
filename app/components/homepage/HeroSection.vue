<script setup lang="ts">
import type { Collections } from '@nuxt/content';

defineProps<{ hero: Collections['homepage']['hero'] }>();
</script>

<template>
  <section class="hero shell" aria-labelledby="hero-title">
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
        <a class="button button-dark" :href="hero.workflowLink.href">{{ hero.workflowLink.label }} <span aria-hidden="true">↓</span></a>
        <NuxtLink
          class="button button-outline"
          :to="hero.githubLink.href"
          target="_blank"
        >
          {{ hero.githubLink.label }} <span aria-hidden="true">↗</span>
        </NuxtLink>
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
.button-outline:hover {
  border-color: var(--teal);
  background: transparent;
  color: var(--teal);
}
</style>
