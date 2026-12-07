<script setup lang="ts">
import architectureSvg from '~~/public/images/diagrams/architecture.svg?raw';

const { data: architecture, error } = await useAsyncData('architecture-content', async () => {
  const section = await queryCollection('architecture').first();
  if (!section) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Flok architecture content is missing',
    });
  }
  return section;
});

if (error.value) {
  throw error.value;
}
</script>

<template>
  <section
    v-if="architecture"
    id="architecture"
    class="page-shell grid grid-cols-1 gap-6 md:gap-8"
    aria-labelledby="architecture-title"
  >
    <div>
      <h2 id="architecture-title" class="section-title">
        {{ architecture.heading }}
      </h2>
      <ContentRenderer
        :value="architecture"
        class="section-copy mt-3 max-w-[72ch] [&>p]:mt-0 [&>p]:mb-4 [&>p:last-child]:mb-0"
      />
    </div>

    <div class="grid grid-cols-1 items-start gap-6 min-[901px]:grid-cols-[minmax(0,3fr)_minmax(220px,1fr)]">
      <UiCard as="figure" class="m-0 p-2 sm:p-3 lg:p-4">
        <!-- eslint-disable-next-line vue/no-v-html -- Local, checked-in SVG artwork. -->
        <div class="[&>svg]:block [&>svg]:h-auto [&>svg]:w-full" v-html="architectureSvg" />
        <figcaption class="mt-3 flex justify-center">
          <UiButton as-child variant="outline" size="action">
            <NuxtLink to="/images/diagrams/architecture.svg" external>
              {{ architecture.diagram.linkLabel }} <span aria-hidden="true">↗</span>
            </NuxtLink>
          </UiButton>
        </figcaption>
      </UiCard>

      <div id="workflow-sequence">
        <h3 class="mt-2 mb-3.5 text-lg">
          {{ architecture.sequence.heading }}
        </h3>
        <ol class="m-0 ps-7 text-sm leading-normal">
          <li v-for="(step, index) in architecture.sequence.steps" :key="step" class="relative mb-2.5 marker:text-transparent">
            <span class="absolute -start-7 top-0.5 grid size-4.5 place-items-center rounded-full bg-accent font-mono text-2xs leading-normal font-bold text-accent-foreground" aria-hidden="true">{{ index + 1 }}</span>
            {{ step }}
          </li>
        </ol>
      </div>
    </div>

    <div class="grid grid-cols-1 justify-items-start gap-4">
      <p class="section-copy m-0 max-w-[72ch]">
        {{ architecture.currentStatus }}
      </p>
      <UiButton as-child variant="outline" size="action">
        <NuxtLink :to="architecture.designLink.href" target="_blank">
          {{ architecture.designLink.label }} <span aria-hidden="true">↗</span>
        </NuxtLink>
      </UiButton>
    </div>
  </section>
</template>
