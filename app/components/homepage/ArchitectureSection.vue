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
    class="architecture-section shell"
    aria-labelledby="architecture-title"
  >
    <h2 id="architecture-title">
      {{ architecture.heading }}
    </h2>
    <p class="architecture-intro">
      {{ architecture.introduction }}
    </p>

    <div class="architecture-layout">
      <figure class="architecture-figure">
        <img
          src="/images/diagrams/architecture.svg"
          :alt="architecture.diagram.description"
          width="1100"
          height="744"
        >
        <figcaption>
          <a class="text-link" href="/images/diagrams/architecture.svg">
            {{ architecture.diagram.linkLabel }} <span aria-hidden="true">↗</span>
          </a>
        </figcaption>
      </figure>

      <div class="architecture-sequence">
        <h3>{{ architecture.sequence.heading }}</h3>
        <ol>
          <li v-for="(step, index) in architecture.sequence.steps" :key="step">
            <span class="architecture-step" aria-hidden="true">{{ index + 1 }}</span>
            {{ step }}
          </li>
        </ol>
      </div>
    </div>

    <p class="architecture-status">
      {{ architecture.currentStatus }}
    </p>
    <a class="text-link architecture-link" :href="architecture.designLink.href">
      {{ architecture.designLink.label }} <span aria-hidden="true">↗</span>
    </a>
  </section>
</template>

<style scoped>
.architecture-section {
  padding-bottom: 90px;
}

.architecture-intro,
.architecture-status {
  max-width: 72ch;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.7;
}

.architecture-intro {
  margin: 16px 0 24px;
}

.architecture-layout {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(220px, 1fr);
  align-items: start;
  gap: 24px;
}

.architecture-figure {
  margin: 0;
  padding: clamp(8px, 1.5vw, 18px);
  border: 1px solid var(--line);
  background: #fff;
}

.architecture-figure img {
  display: block;
  width: 100%;
  height: auto;
}

.architecture-figure figcaption {
  margin: 8px 0 2px;
  text-align: center;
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

.architecture-status {
  margin: 24px 0 12px;
}

.architecture-link {
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 900px) {
  .architecture-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 760px) {
  .architecture-section {
    padding-bottom: 55px;
  }
}
</style>
