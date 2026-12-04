<script setup lang="ts">
import { goosePaths } from '~/utils/goose-sprite.mjs';
</script>

<template>
  <div class="bg-accent-soft">
    <header class="page-shell flex h-[110px] items-center justify-between border-0 border-b border-solid border-border max-[761px]:h-[85px]">
      <a
        class="inline-flex items-center gap-[11px] text-[48px] leading-none font-extrabold tracking-[-3.5px] max-[761px]:text-[39px] max-[761px]:tracking-[-2.7px]"
        href="#"
        aria-label="Flok home"
      >
        <svg
          class="size-11 shrink-0 text-accent max-[761px]:size-9"
          viewBox="-2 0 30 30"
          shape-rendering="crispEdges"
          aria-hidden="true"
        >
          <path :d="goosePaths.body" fill="currentColor" />
          <path :d="goosePaths.belly" fill="currentColor" />
          <path :d="goosePaths.beakAndFeet" class="fill-focus" />
          <path :d="goosePaths.eye" class="fill-foreground" />
        </svg><span>flok<span class="text-focus">.</span></span>
      </a>
      <nav class="flex items-center gap-[34px] text-[14px] font-medium max-[761px]:gap-5 max-[761px]:text-[12px] max-[371px]:gap-3" aria-label="Main navigation">
        <a class="hover:text-accent max-[761px]:hidden" href="#workflow-sequence">The workflow</a>
        <a class="hover:text-accent" href="#principles">The thinking</a>
        <a class="border-0 hover:text-accent min-[761px]:border-l min-[761px]:border-solid min-[761px]:border-border min-[761px]:pl-8" href="https://github.com/flok-ai">GitHub <span class="ml-[9px]" aria-hidden="true">↗</span></a>
      </nav>
    </header>
  </div>
</template>
