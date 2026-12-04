<script setup lang="ts">
import type { Collections } from '@nuxt/content';
import { COLORS, FIELD } from '~/features/factory-field/engine.mjs';
import { mountFactoryField } from '~/features/factory-field/field-view.mjs';

defineProps<{ copy: Collections['homepage']['factoryField'] }>();

const host = useTemplateRef<HTMLElement>('host');
let dispose: (() => void) | undefined;

const controls = [
  {
    id: 'play',
    label: 'Ⅱ Pause',
  },
  {
    id: 'step',
    label: 'Next beat →',
  },
  {
    id: 'replay',
    label: '↺ Replay',
  },
];

onMounted(() => {
  if (host.value) {
    dispose = mountFactoryField(host.value);
  }
});

onBeforeUnmount(() => dispose?.());
</script>

<template>
  <section id="factory-field" class="bg-[#191d29] text-[#e3e3ed]" aria-labelledby="factory-field-title">
    <header class="page-shell pt-14 md:pt-20">
      <p class="eyebrow text-(color:--factory-eyebrow)" :style="{ '--factory-eyebrow': COLORS.coder }">
        {{ copy.eyebrow }}
      </p>
      <h2 id="factory-field-title" class="section-title">
        {{ copy.heading }}
      </h2>
      <p class="mt-3 mb-0 max-w-[65ch] text-[15px] leading-[1.7] text-[#c7c7d7]">
        {{ copy.description }}
      </p>
    </header>
    <div
      ref="host"
      class="page-shell relative isolate min-w-0 font-[family-name:ui-monospace,SFMono-Regular,Consolas,monospace]"
      data-factory-field
    >
      <div
        class="overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#bd9af5]"
        data-factory-viewport
        tabindex="0"
        role="region"
        aria-label="Factory field. Scroll horizontally on small screens."
      >
        <svg
          class="factory-grid block h-auto w-full min-w-[1050px]"
          :viewBox="'0 0 ' + FIELD.width + ' ' + FIELD.height"
          role="group"
          aria-label="Several issues pass from planners to coders and reviewers in separate sandboxes."
        >
          <g data-boxes />
          <g data-documents aria-hidden="true" />
        </svg>
      </div>
      <div
        class="pointer-events-none absolute z-10 max-w-60 border border-solid border-[#596375] bg-[#232837] px-3 py-2.5 text-[11px] leading-[1.55] text-[#ececf2]"
        data-factory-inspection
        role="status"
        hidden
      />
      <div
        class="flex flex-wrap items-center justify-center gap-x-[30px] gap-y-2 border-0 border-t border-solid border-[#2b303e] px-3 py-5 max-[371px]:gap-x-4"
        role="group"
        aria-label="Factory animation controls"
      >
        <UiButton
          v-for="control in controls"
          :key="control.id"
          type="button"
          variant="arcade"
          size="arcade"
          class="border border-transparent px-[5px] py-[9px] font-[family-name:ui-monospace,SFMono-Regular,Consolas,monospace] text-[12px] text-[#c7c7d7]
                 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#bd9af5] max-[761px]:text-[12px]"
          :data-factory-control="control.id"
        >
          {{ control.label }}
        </UiButton>
      </div>
      <p class="sr-only" data-factory-announcement aria-live="polite" />
      <noscript>
        Flok agents plan, code and review in separate sandboxes. Work passes between agents, and reviewed pull requests are delivered for human review.
      </noscript>
    </div>
  </section>
</template>

<style scoped>
.factory-grid :deep([data-box]) {
  outline: none;
  cursor: help;
}

.factory-grid :deep(.factory-frame) {
  stroke-linecap: square;
  stroke-linejoin: miter;
}

.factory-grid :deep([data-box]:focus-visible .factory-frame) {
  stroke: #d9dce6;
  stroke-opacity: 1;
  stroke-dasharray: 3 3;
}

.factory-grid :deep(.factory-message) {
  font-size: 12px;
  letter-spacing: 0.1px;
}
</style>
