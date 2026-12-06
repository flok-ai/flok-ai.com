<script setup lang="ts">
defineProps<{ homepage: boolean }>();
</script>

<template>
  <footer
    class="page-shell flex items-center"
    :class="homepage
      ? 'min-h-35 gap-x-8 gap-y-3 max-md:min-h-32 max-md:flex-wrap max-md:gap-x-3 max-md:py-7'
      : 'flex-wrap justify-center gap-x-2 gap-y-1 py-8 text-center text-xs text-slate-500'"
  >
    <a v-if="homepage" class="inline-flex items-center text-2xl leading-none font-bold tracking-tighter" href="#top">flok<span class="text-brand-orange">.</span></a>
    <p class="m-0" :class="{ 'text-2xs text-muted-foreground': homepage }">
      Copyright 2026{{ homepage ? ',' : '' }}
      <a
        class="hover:text-accent"
        href="https://julie.io"
        target="_blank"
        rel="noopener noreferrer"
      >Julie Ng</a>{{ homepage ? '' : '.' }}
    </p>
    <nav
      class="flex flex-wrap"
      :class="homepage ? 'ml-auto justify-end gap-4 text-2xs text-muted-foreground' : 'gap-2'"
      aria-label="Legal"
    >
      <NuxtLink :class="homepage ? 'underline underline-offset-4' : 'hover:text-accent'" to="/impressum">
        Impressum
      </NuxtLink>
      <NuxtLink :class="homepage ? 'underline underline-offset-4' : 'hover:text-accent'" to="/privacy">
        Privacy
      </NuxtLink>
    </nav>
  </footer>
</template>
