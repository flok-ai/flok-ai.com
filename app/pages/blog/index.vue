<script setup lang="ts">
defineOptions({ name: 'BlogIndexPage' });

const { data: posts, error } = await useAsyncData('blog-index', () =>
  queryCollection('blog')
    .select('path', 'title', 'date', 'description')
    .order('date', 'DESC')
    .order('path', 'ASC')
    .all(),
);

if (error.value) {
  throw error.value;
}

useSeoMeta({
  title: 'Blog | Flok',
  description: 'Articles and product updates from Flok.',
});
</script>

<template>
  <ContentPage title="Blog" centered>
    <ul v-if="posts?.length" class="m-0 list-none p-0">
      <li v-for="post in posts" :key="post.path" class="border-0 border-b border-solid border-border py-6 first:pt-0">
        <time :datetime="post.date" class="font-mono text-xs text-muted-foreground">{{ formatBlogDate(post.date) }}</time>
        <h2 class="my-1 text-xl font-semibold">
          <NuxtLink :to="post.path">
            {{ post.title }}
          </NuxtLink>
        </h2>
        <p class="m-0">
          {{ post.description }}
        </p>
      </li>
    </ul>
    <p v-else>
      No posts yet.
    </p>
  </ContentPage>
</template>
