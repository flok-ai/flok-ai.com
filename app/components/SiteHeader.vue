<script setup lang="ts">
import { goosePaths } from '~/utils/goose-sprite.mjs';

defineProps<{ homepage: boolean }>();
</script>

<template>
  <div id="top" :class="homepage ? 'dark:bg-slate-800' : 'border border-solid border-gray-200'">
    <header class="page-shell flex h-28 items-center justify-between max-md:h-21">
      <NuxtLink
        class="inline-flex items-center gap-3 text-5xl/none font-bold tracking-[-3.5px] max-md:text-[39px] max-md:tracking-[-2.7px]"
        :to="homepage ? '#top' : '/'"
        aria-label="Flok home"
      >
        <svg
          class="size-11 shrink-0 text-accent max-md:size-9"
          viewBox="-2 0 30 30"
          shape-rendering="crispEdges"
          aria-hidden="true"
        >
          <path :d="goosePaths.body" fill="currentColor" />
          <path :d="goosePaths.belly" fill="currentColor" />
          <path :d="goosePaths.beakAndFeet" class="fill-brand-orange" />
          <path :d="goosePaths.eye" class="fill-factory" />
        </svg><span>flok<span class="text-brand-orange">.</span></span>
      </NuxtLink>
      <div class="flex items-center gap-2 text-xs font-medium sm:gap-5 md:gap-8 md:text-sm">
        <nav class="flex items-center gap-2 sm:gap-5 md:gap-8" aria-label="Main navigation">
          <template v-if="homepage">
            <a class="hover:text-accent" href="#architecture">Architecture</a>
            <a class="hover:text-accent" href="#features">Features</a>
          </template>
          <NuxtLink v-else class="hover:text-accent" to="/">
            Home
          </NuxtLink>
          <NuxtLink class="hover:text-accent" to="/blog">
            Blog
          </NuxtLink>
        </nav>
        <a class="border-0 hover:text-accent md:border-l md:border-solid md:border-border md:pl-8" href="https://github.com/flok-ai">GitHub <span class="ml-2 max-md:hidden" aria-hidden="true">↗</span></a>
      </div>
    </header>
  </div>
</template>
