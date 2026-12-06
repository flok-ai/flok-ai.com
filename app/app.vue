<script setup lang="ts">
const route = useRoute();
const isHomepage = computed(() => route.path === '/');
</script>

<template>
  <SiteShell :homepage="isHomepage">
    <NuxtPage />
  </SiteShell>
</template>
