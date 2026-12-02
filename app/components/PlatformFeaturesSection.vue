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
    class="features-section shell"
    aria-labelledby="features-title"
  >
    <div class="section-heading">
      <h2 id="features-title">
        {{ features.heading }}
      </h2>
      <p class="section-intro">
        {{ features.introduction }}
      </p>
    </div>

    <ul class="feature-cards" role="list">
      <li v-for="feature in features.items" :key="feature.title">
        <div class="feature-heading">
          <div>
            <p class="feature-category">
              {{ feature.category }}
            </p>
            <h3>{{ feature.title }}</h3>
          </div>
          <img
            v-if="feature.icon"
            :src="`/images/features/${feature.icon}.png`"
            alt=""
            width="40"
            height="40"
            class="feature-icon"
          >
        </div>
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

    <a class="text-link features-link" :href="features.designLink.href">
      {{ features.designLink.label }} <span aria-hidden="true">↗</span>
    </a>
  </section>
</template>

<style scoped>
.features-section {
  padding-bottom: 90px;
}

.feature-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  padding: 0;
  margin: 0;
  list-style: none;
}

.feature-cards li {
  padding: 24px;
  border: 1px solid var(--line);
  background: #faf9fd;
}

.feature-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.feature-icon {
  flex: none;
  image-rendering: pixelated;
}

.feature-category {
  margin: 0 0 8px;
  color: var(--teal);
  font: 11px/1.5 var(--mono);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.feature-cards h3 {
  margin: 0;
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

.features-link {
  margin-top: 24px;
}

@media (max-width: 900px) {
  .feature-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .features-section {
    padding-bottom: 55px;
  }

  .feature-cards {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
</style>
