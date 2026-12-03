<script setup lang="ts">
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
      <p class="section-copy mt-3 mb-0 max-w-[72ch]">
        {{ architecture.introduction }}
      </p>
    </div>

    <div class="grid grid-cols-1 items-start gap-6 min-[901px]:grid-cols-[minmax(0,3fr)_minmax(220px,1fr)]">
      <UiCard as="figure" class="m-0 bg-white p-[clamp(8px,1.5vw,18px)]">
        <img
          class="block h-auto w-full"
          src="/images/diagrams/architecture.svg"
          :alt="architecture.diagram.description"
          width="1100"
          height="744"
        >
        <figcaption class="mt-3 flex justify-center">
          <UiButton as-child variant="outline" size="action">
            <NuxtLink to="/images/diagrams/architecture.svg" external>
              {{ architecture.diagram.linkLabel }} <span aria-hidden="true">↗</span>
            </NuxtLink>
          </UiButton>
        </figcaption>
      </UiCard>

      <div id="workflow-sequence">
        <h3 class="mt-2 mb-3.5 text-[18px]">
          {{ architecture.sequence.heading }}
        </h3>
        <ol class="m-0 ps-[27px] text-[14px] leading-normal">
          <li v-for="(step, index) in architecture.sequence.steps" :key="step" class="relative mb-2.5 marker:text-transparent">
            <span class="absolute -start-[27px] top-0.5 grid size-[18px] place-items-center rounded-full bg-[#3a42b0] font-mono text-[11px] leading-[normal] font-bold text-white" aria-hidden="true">{{ index + 1 }}</span>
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
