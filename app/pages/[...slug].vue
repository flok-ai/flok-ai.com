<script setup lang="ts">
defineOptions({ name: 'LegalContentPage' });

definePageMeta({
  key: route => route.path,
});

const path = useRoute().path.replace(/\/+$/, '');
const { data: page, error } = await useAsyncData(`legal-page:${path}`, () =>
  queryCollection('legal').path(path).first(),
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
  <div class="page-shell py-12 md:py-18">
    <article v-if="page" :lang="page.lang" class="max-w-3xl">
      <h1 class="section-title">
        {{ page.title }}
      </h1>
      <ContentRenderer
        :value="page"
        class="mt-8 text-base/relaxed text-slate-700 wrap-break-word [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-factory"
      />
    </article>
  </div>
</template>
