<script setup lang="ts">
const { data: features, error } = await useAsyncData('platform-features', async () => {
  const record = await queryCollection('platformFeatures').first();
  if (!record) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Flok platform feature content is missing',
    });
  }
  return record;
});

if (error.value) {
  throw error.value;
}
</script>

<template>
  <section
    v-if="features"
    id="features"
    class="page-shell grid grid-cols-1 gap-6 md:gap-8"
    aria-labelledby="features-title"
  >
    <div class="features-heading">
      <h2 id="features-title">
        {{ features.heading }}
      </h2>
      <p>
        {{ features.introduction }}
      </p>
    </div>

    <ul class="feature-cards m-0 grid list-none gap-3 p-0 min-[561px]:grid-cols-2 min-[561px]:gap-5 min-[901px]:grid-cols-3" role="list">
      <li v-for="feature in features.items" :key="feature.title">
        <p class="feature-category">
          {{ feature.category }}
        </p>
        <h3>{{ feature.title }}</h3>
        <dl>
          <div>
            <dt>Challenge</dt>
            <dd>{{ feature.challenge }}</dd>
          </div>
          <div>
            <dt>Solution</dt>
            <dd>{{ feature.solution }}</dd>
          </div>
        </dl>
      </li>
    </ul>

    <UiButton
      as-child
      variant="outline"
      size="action"
      class="justify-self-start"
    >
      <NuxtLink :to="features.designLink.href" target="_blank">
        {{ features.designLink.label }} <span aria-hidden="true">↗</span>
      </NuxtLink>
    </UiButton>
  </section>
</template>

<style scoped>
.features-heading p {
  max-width: 65ch;
  margin: 12px 0 0;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.7;
}

.feature-cards li {
  padding: 24px;
  border: 1px solid var(--line);
  background: #faf9fd;
}

.feature-category {
  margin: 0 0 8px;
  color: var(--teal);
  font: 11px/1.5 var(--mono);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.feature-cards h3 {
  margin: 0 0 18px;
  font-size: 21px;
  line-height: 1.2;
}

.feature-cards dl {
  display: grid;
  gap: 12px;
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
}

.feature-cards dt {
  font-weight: 600;
}

.feature-cards dd {
  margin: 2px 0 0;
  color: var(--muted);
}
</style>
