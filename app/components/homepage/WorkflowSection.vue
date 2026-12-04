<script setup lang="ts">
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
  <section id="workflow" class="page-shell pt-22 pb-20 max-md:py-14" aria-labelledby="workflow-title">
    <div class="mb-10 flex items-end justify-between gap-12 max-md:mb-6 max-md:block">
      <div>
        <p class="eyebrow">
          02 / The workflow
        </p><h2 id="workflow-title" class="section-title">
          A little autonomy.<br>A lot of intention.
        </h2>
      </div><p class="section-copy m-0 mb-1 w-76 max-md:mt-6 max-md:w-auto max-md:max-w-sm max-md:text-sm">
        Follow one task from an idea to a reviewed change. Agents do the legwork. You decide what lands.
      </p>
    </div>
    <HomepageWorkflowBoard v-if="workflow" :stages="workflow" />
    <p class="m-0 mt-4 flex justify-between gap-8 font-mono text-[8px] leading-relaxed tracking-[0.4px] text-muted-foreground max-md:flex-col max-md:gap-1.5 max-md:text-[7px]">
      <span>FIG. 01 — AUTONOMY WITH CHECKPOINTS</span><span>Click any stage to explore. The demo pauses for human review.</span>
    </p>
  </section>
</template>
