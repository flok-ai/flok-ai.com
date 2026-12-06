<script setup lang="ts">
const route = useRoute();
const isHomepage = computed(() => route.path === '/');
</script>

<template>
  <div :class="{ 'document-shell': !isHomepage }">
    <a class="sr-only z-10 bg-primary text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-5 focus:p-4" href="#main">Skip to content</a>
    <SiteHeader :homepage="isHomepage" />

    <main id="main">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>
