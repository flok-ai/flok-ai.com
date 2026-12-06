<script setup lang="ts">
import type { NuxtError } from '#app';

defineOptions({ name: 'SiteErrorPage' });

const props = defineProps<{ error: NuxtError }>();
const isNotFound = computed(() => props.error.statusCode === 404);
const title = computed(() => isNotFound.value ? 'Page not found' : 'Something went wrong');

useSeoMeta({ title: () => `${title.value} | Flok` });
</script>

<template>
  <SiteShell :homepage="false">
    <ContentPage :title="title">
      <p v-if="isNotFound">
        The page you’re looking for is missing.
      </p>
      <p v-else>
        This page couldn’t be loaded.
      </p>
    </ContentPage>
  </SiteShell>
</template>
