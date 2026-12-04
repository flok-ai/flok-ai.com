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
  <section id="workflow" class="page-shell pt-[90px] pb-20 max-[761px]:py-[55px]" aria-labelledby="workflow-title">
    <div class="mb-[38px] flex items-end justify-between gap-[50px] max-[761px]:mb-[26px] max-[761px]:block">
      <div>
        <p class="eyebrow mb-5 max-[761px]:mb-5">
          02 / The workflow
        </p><h2 id="workflow-title" class="section-title">
          A little autonomy.<br>A lot of intention.
        </h2>
      </div><p class="section-copy m-0 mb-1 w-[300px] max-[761px]:mt-[22px] max-[761px]:w-auto max-[761px]:max-w-[370px] max-[761px]:text-[14px]">
        Follow one task from an idea to a reviewed change. Agents do the legwork. You decide what lands.
      </p>
    </div>
    <HomepageWorkflowBoard v-if="workflow" :stages="workflow" />
    <p class="m-0 mt-[18px] flex justify-between gap-[30px] font-mono text-[8px] leading-[1.6] tracking-[0.4px] text-muted-foreground max-[761px]:flex-col max-[761px]:gap-1.5 max-[761px]:text-[7px]">
      <span>FIG. 01 — AUTONOMY WITH CHECKPOINTS</span><span>Click any stage to explore. The demo pauses for human review.</span>
    </p>
  </section>
</template>
