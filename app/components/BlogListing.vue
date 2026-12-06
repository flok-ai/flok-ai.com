<script setup lang="ts">
const categories = [
  {
    label: 'All',
    path: '/blog',
  },
  {
    label: 'Articles',
    path: '/blog/articles',
  },
  {
    label: 'Updates',
    path: '/blog/updates',
  },
];

const props = defineProps<{ category?: 'articles' | 'updates' }>();
const activePath = computed(() => props.category ? `/blog/${props.category}` : '/blog');
const visiblePosts = computed(() => {
  if (!props.category) {
    return posts.value ?? [];
  }
  return (posts.value ?? []).filter(post => post.category === props.category);
});

const { data: posts, error } = await useAsyncData('blog-index', () =>
  queryCollection('blog')
    .select('path', 'title', 'date', 'description', 'category')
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
    <nav class="mb-8 flex flex-wrap gap-2" aria-label="Blog categories">
      <NuxtLink
        v-for="filter in categories"
        :key="filter.path"
        :to="filter.path"
        :aria-current="activePath === filter.path ? 'page' : undefined"
        class="px-3 py-1.5 text-sm text-factory! no-underline! hover:bg-slate-100"
        :class="{ 'bg-slate-100 font-semibold': activePath === filter.path }"
      >
        {{ filter.label }}
      </NuxtLink>
    </nav>
    <ul v-if="visiblePosts.length" class="m-0 list-none p-0">
      <li v-for="post in visiblePosts" :key="post.path" class="border-0 border-b border-solid border-border py-6 first:pt-0">
        <div class="flex flex-wrap gap-x-3 font-mono text-xs text-muted-foreground">
          <time :datetime="post.date">{{ formatBlogDate(post.date) }}</time>
          <NuxtLink class="text-slate-500! capitalize no-underline! hover:underline!" :to="`/blog/${post.category}`">
            {{ post.category }}
          </NuxtLink>
        </div>
        <h2 class="mt-2! text-xl font-semibold">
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
