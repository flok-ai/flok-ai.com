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
      <h2 id="architecture-title">
        {{ architecture.heading }}
      </h2>
      <p class="architecture-intro mt-3 mb-0">
        {{ architecture.introduction }}
      </p>
    </div>

    <div class="grid grid-cols-1 items-start gap-6 min-[901px]:grid-cols-[minmax(0,3fr)_minmax(220px,1fr)]">
      <figure class="architecture-figure m-0">
        <img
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
      </figure>

      <div id="workflow-sequence" class="architecture-sequence">
        <h3>{{ architecture.sequence.heading }}</h3>
        <ol>
          <li v-for="(step, index) in architecture.sequence.steps" :key="step">
            <span class="architecture-step" aria-hidden="true">{{ index + 1 }}</span>
            {{ step }}
          </li>
        </ol>
      </div>
    </div>

    <div class="grid grid-cols-1 justify-items-start gap-4">
      <p class="architecture-status m-0">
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

<style scoped>
.architecture-intro,
.architecture-status {
  max-width: 72ch;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.7;
}

.architecture-figure {
  padding: clamp(8px, 1.5vw, 18px);
  border: 1px solid var(--line);
  background: #fff;
}

.architecture-figure img {
  display: block;
  width: 100%;
  height: auto;
}

.architecture-sequence h3 {
  margin: 8px 0 14px;
  font-size: 18px;
}

.architecture-sequence ol {
  margin: 0;
  padding-inline-start: 27px;
  font-size: 14px;
  line-height: 1.5;
}

.architecture-sequence li {
  position: relative;
  margin-bottom: 10px;
}

.architecture-sequence li::marker {
  color: transparent;
}

.architecture-step {
  position: absolute;
  inset-inline-start: -27px;
  top: 2px;
  display: grid;
  width: 18px;
  height: 18px;
  place-items: center;
  border-radius: 50%;
  background: #3a42b0;
  color: #fff;
  font: 700 11px var(--mono);
}
</style>
