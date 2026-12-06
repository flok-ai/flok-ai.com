<script setup lang="ts">
defineProps<{ homepage: boolean }>();
</script>

<template>
  <div :class="{ 'document-shell': !homepage }">
    <a class="sr-only z-10 bg-primary text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-5 focus:p-4" href="#main">Skip to content</a>
    <SiteHeader :homepage="homepage" />

    <main id="main">
      <slot />
    </main>
    <SiteFooter :homepage="homepage" />
  </div>
</template>
