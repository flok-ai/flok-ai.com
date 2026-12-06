<script setup lang="ts">
defineOptions({ name: 'MarkdownContentPage' });

definePageMeta({
  key: route => route.path,
});

const path = useRoute().path.replace(/\/+$/, '');
const { data: page, error } = await useAsyncData(`page:${path}`, () =>
  queryCollection('page').path(path).first(),
);

if (error.value) {
  throw error.value;
}

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true,
  });
}

useSeoMeta({
  title: () => `${page.value?.title} | Flok`,
  description: () => page.value?.description,
});
</script>

<template>
  <ContentPage v-if="page" :title="page.title" :lang="page.lang">
    <ContentRenderer :value="page" />
  </ContentPage>
</template>
