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
    <div>
      <h2 id="features-title" class="section-title">
        {{ features.heading }}
      </h2>
      <p class="section-copy m-0 mt-3 max-w-[65ch]">
        {{ features.introduction }}
      </p>
    </div>

    <ul class="m-0 grid list-none gap-3 p-0 min-[561px]:grid-cols-2 min-[561px]:gap-5 min-[901px]:grid-cols-3" role="list">
      <UiCard
        v-for="feature in features.items"
        :key="feature.title"
        as="li"
        class="p-6"
      >
        <p class="m-0 mb-2 font-mono text-[11px] leading-normal tracking-[0.05em] text-accent uppercase">
          {{ feature.category }}
        </p>
        <h3 class="m-0 mb-[18px] text-[21px] leading-[1.2]">
          {{ feature.title }}
        </h3>
        <dl class="m-0 grid gap-3 text-[14px] leading-[1.55]">
          <div>
            <dt class="font-semibold">
              Challenge
            </dt>
            <dd class="m-0 mt-0.5 text-muted-foreground">
              {{ feature.challenge }}
            </dd>
          </div>
          <div>
            <dt class="font-semibold">
              Solution
            </dt>
            <dd class="m-0 mt-0.5 text-muted-foreground">
              {{ feature.solution }}
            </dd>
          </div>
        </dl>
      </UiCard>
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
