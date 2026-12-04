<script setup lang="ts">
import { goosePaths } from '~/utils/goose-sprite.mjs';
</script>

<template>
  <div class="bg-slate-800 text-slate-50">
    <header class="page-shell flex h-28 items-center justify-between max-md:h-21">
      <a
        class="inline-flex items-center gap-3 text-5xl/none font-extrabold tracking-[-3.5px] max-md:text-[39px] max-md:tracking-[-2.7px]"
        href="#"
        aria-label="Flok home"
      >
        <svg
          class="size-11 shrink-0 text-brand-teal max-md:size-9"
          viewBox="-2 0 30 30"
          shape-rendering="crispEdges"
          aria-hidden="true"
        >
          <path :d="goosePaths.body" fill="currentColor" />
          <path :d="goosePaths.belly" fill="currentColor" />
          <path :d="goosePaths.beakAndFeet" class="fill-brand-orange" />
          <path :d="goosePaths.eye" class="fill-factory" />
        </svg><span>flok<span class="text-brand-orange">.</span></span>
      </a>
      <nav class="flex items-center gap-3 text-xs font-medium min-[371px]:gap-5 md:gap-8 md:text-sm" aria-label="Main navigation">
        <a class="hover:text-brand-teal max-md:hidden" href="#workflow-sequence">The workflow</a>
        <a class="border-0 hover:text-brand-teal md:border-l md:border-solid md:border-slate-600 md:pl-8" href="https://github.com/flok-ai">GitHub <span class="ml-2" aria-hidden="true">↗</span></a>
      </nav>
    </header>
  </div>
</template>
