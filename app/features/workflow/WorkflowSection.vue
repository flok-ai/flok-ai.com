<script setup lang="ts">
import WorkflowBoard from './WorkflowBoard.vue';

const { data: workflow, error } = await useAsyncData('workflow-content', async () => {
  const record = await queryCollection('workflow').first();
  if (!record) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Flok workflow content is missing',
    });
  }
  return record.stages;
});

if (error.value) {
  throw error.value;
}
</script>

<template>
  <section id="workflow" class="workflow-section shell" aria-labelledby="workflow-title">
    <div class="section-heading">
      <div>
        <p class="eyebrow">
          02 / THE WORKFLOW
        </p><h2 id="workflow-title">
          A little autonomy.<br>A lot of intention.
        </h2>
      </div><p class="section-intro">
        Follow one task from an idea to a reviewed change. Agents do the legwork. You decide what lands.
      </p>
    </div>
    <WorkflowBoard v-if="workflow" :stages="workflow" />
    <p class="diagram-caption">
      <span>FIG. 01 — AUTONOMY WITH CHECKPOINTS</span><span>Click any stage to explore. The demo pauses for human review.</span>
    </p>
  </section>
</template>
