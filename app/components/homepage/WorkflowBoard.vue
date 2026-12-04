<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';

import type { Collections } from '@nuxt/content';

const props = defineProps<{ stages: Collections['workflow']['stages'] }>();

const stageOrder = [
  {
    id: 'define',
    iconClass: 'icon-intent',
    icon: '◎',
  },
  {
    id: 'build',
    iconClass: 'icon-build',
    icon: '</>',
  },
  {
    id: 'verify',
    iconClass: 'icon-check',
    icon: '✓',
  },
  {
    id: 'review',
    iconClass: 'icon-review',
    icon: '⊞',
  },
  {
    id: 'merge',
    iconClass: 'icon-merge',
    icon: '↗',
  },
] as const;

type StageId = typeof stageOrder[number]['id'];

const stageDurationMs = 3600;

const board = useTemplateRef<HTMLElement>('board');
const replayButton = useTemplateRef<HTMLButtonElement>('replayButton');
const currentStage = ref<StageId>('define');
const paused = ref(false);
const stages = computed(() => stageOrder.map(stage => ({
  ...props.stages[stage.id],
  ...stage,
})));
const stageIndex = computed(() => stageOrder.findIndex(stage => stage.id === currentStage.value));
const step = computed(() => props.stages[currentStage.value]);
const atCheckpoint = computed(() => currentStage.value === 'review' || currentStage.value === 'merge');
const playLabel = computed(() => paused.value ? 'Play' : 'Pause');

let visible = false;
let timer: ReturnType<typeof setTimeout> | undefined;
let motion: MediaQueryList | undefined;
let observer: IntersectionObserver | undefined;

function stageNumber (index: number) {
  return String(index + 1).padStart(2, '0');
}

function stageState (index: number) {
  if (index < stageIndex.value) {
    return 'COMPLETE';
  }
  if (index > stageIndex.value) {
    return 'QUEUED';
  }
  return step.value.state;
}

function schedule () {
  clearTimeout(timer);
  // Automatic playback stops at Review until the visitor approves the demo change.
  const next = stageOrder[stageIndex.value + 1];
  if (!paused.value && visible && !document.hidden && !atCheckpoint.value && next) {
    timer = setTimeout(() => showStage(next.id), stageDurationMs);
  }
}

function showStage (id: StageId) {
  currentStage.value = id;
  schedule();
}

function selectStage (id: StageId) {
  paused.value = true;
  showStage(id);
}

function togglePlayback () {
  paused.value = !paused.value;
  schedule();
}

function replay () {
  paused.value = motion?.matches ?? false;
  showStage('define');
}

async function approve () {
  if (currentStage.value === 'review') {
    selectStage('merge');
    await nextTick();
    replayButton.value?.focus({ preventScroll: true });
  }
}

function pauseForReducedMotion (event: MediaQueryListEvent) {
  if (event.matches) {
    paused.value = true;
    schedule();
  }
}

onMounted(() => {
  if (!board.value) {
    return;
  }

  motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  paused.value = motion.matches;
  motion.addEventListener('change', pauseForReducedMotion);
  document.addEventListener('visibilitychange', schedule);
  observer = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    schedule();
  }, { threshold: 0.25 });
  observer.observe(board.value);
});

onBeforeUnmount(() => {
  clearTimeout(timer);
  observer?.disconnect();
  motion?.removeEventListener('change', pauseForReducedMotion);
  document.removeEventListener('visibilitychange', schedule);
});
</script>

<template>
  <div
    ref="board"
    class="workflow-board relative border border-solid border-foreground bg-foreground px-8 pt-6 text-background
      shadow-[0.375rem_0.375rem_0] shadow-stone-200
      max-md:px-4 max-md:pt-5 max-md:shadow-[0.25rem_0.25rem_0]"
    data-workflow
    :data-stage="stageIndex"
    :data-paused="paused || atCheckpoint"
  >
    <div class="flex items-center justify-between gap-5 font-mono text-2xs tracking-widest max-md:items-start max-md:gap-2 max-md:text-[8px]">
      <div class="flex items-center gap-2.5 max-md:gap-1.5">
        <span class="size-1.5 bg-accent-soft" /><span>FROM INTENT TO CHANGE</span><span class="ml-1 text-stone-400 max-md:hidden">/ 001</span>
      </div><span class="text-[8px] tracking-[0.7px] text-stone-400 max-md:max-w-17.5 max-md:text-right max-md:text-[6px] max-md:leading-normal">ILLUSTRATIVE WORKFLOW</span>
    </div>
    <div
      class="relative mt-10 mb-8 grid grid-cols-5 gap-3.5 max-md:my-6.5 max-md:grid-cols-1 max-md:gap-2"
      data-pipeline
      role="group"
      aria-label="Explore workflow stages"
    >
      <svg
        class="absolute inset-x-0 top-6 h-20 w-full overflow-visible max-md:hidden"
        viewBox="0 0 1000 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      ><path class="track" d="M90 40H910" /><path class="track-active" d="M90 40H910" /><path class="moving-packet" d="M90 40H910" /></svg>
      <button
        v-for="(item, index) in stages"
        :key="item.id"
        type="button"
        class="stage relative flex min-h-46 flex-col border border-solid border-stone-600 bg-stone-800 px-3.5 pt-3.5 pb-3 text-left text-stone-200
               hover:border-accent-soft max-[1101px]:px-2 max-[1101px]:py-3
               max-md:grid max-md:min-h-19 max-md:grid-cols-[32px_1fr_75px] max-md:gap-x-3 max-md:gap-y-1 max-md:px-3 max-md:py-3
               max-[371px]:grid-cols-[26px_1fr_60px] max-[371px]:gap-1.5"
        :class="{
          'is-current': item.id === currentStage,
          'is-complete': index < stageIndex,
        }"
        :data-stage-button="index"
        :aria-pressed="item.id === currentStage"
        @click="selectStage(item.id)"
      >
        <span data-stage-role class="font-mono text-[8px] tracking-[0.3px] whitespace-nowrap max-[1101px]:text-[7px] max-md:col-start-2 max-[371px]:text-[6px]">{{ stageNumber(index) }} / {{ item.role }}</span>
        <span
          class="stage-icon mt-6 mb-5 flex h-8.5 items-center text-4xl leading-none text-accent-soft
          max-md:col-start-1 max-md:row-span-3 max-md:row-start-1 max-md:m-0 max-md:h-auto max-md:text-2xl"
          :class="item.iconClass"
          aria-hidden="true"
        >{{ item.icon }}</span>
        <span data-stage-name class="mb-1.5 text-xl font-medium tracking-tight max-md:col-start-2 max-md:m-0 max-md:text-lg">{{ item.name }}</span>
        <span data-stage-caption class="text-2xs leading-normal opacity-80 max-[1101px]:text-3xs max-md:col-start-2">{{ item.caption }}</span>
        <span
          data-stage-state
          class="mt-4.5 block border-0 border-t border-solid border-current pt-2.5 font-mono text-[7px] tracking-[0.6px] opacity-70
          max-md:col-start-3 max-md:row-span-3 max-md:row-start-1 max-md:m-0 max-md:self-center max-md:border-t-0 max-md:p-0
          max-md:text-right"
        >{{ stageState(index) }}</span>
      </button>
    </div>
    <div
      class="grid min-h-56 grid-cols-[1.4fr_1fr] gap-14 border-0 border-t border-solid border-stone-600 py-6
      max-[1101px]:gap-8
      max-md:min-h-0 max-md:grid-cols-1 max-md:gap-6 max-md:py-6"
    >
      <div>
        <p class="m-0 mb-4 font-mono text-[8px] tracking-widest text-accent-soft" data-detail-kicker>
          {{ step.kicker }}
        </p><h3 data-detail-title class="m-0 mb-3.5 text-2xl font-normal tracking-tight max-md:text-xl">
          {{ step.title }}
        </h3><p data-detail-body class="m-0 max-w-md text-xs/relaxed text-stone-300 max-md:text-xs">
          {{ step.body }}
        </p>
      </div><div class="-rotate-1 self-start border border-solid border-stone-300 bg-background px-4 py-3.5 text-foreground max-md:rotate-none">
        <div class="flex items-center gap-2.5 border-0 border-b border-solid border-border pb-3 font-mono text-[8px] max-md:text-3xs">
          <span class="bg-emerald-100 px-1.5 py-1 text-[7px] text-emerald-900" data-artifact-type>{{ step.artifact.type }}</span><span data-artifact-id>{{ step.artifact.file }}</span><span class="ml-auto" aria-hidden="true">↗</span>
        </div><p class="mx-0 my-3 font-mono text-2xs leading-[1.9]" data-artifact-content>
          <template v-for="(line, index) in step.artifact.lines" :key="index">
            <br v-if="index > 0">{{ line }}
          </template>
        </p><div class="flex items-center gap-2 font-mono text-[8px] text-emerald-800">
          <span class="square-dot size-1.5" /><span data-artifact-footer>{{ step.artifact.footer }}</span>
        </div>
      </div>
    </div>
    <div class="flex min-h-16 items-center justify-between gap-5 border-0 border-t border-solid border-stone-600 max-md:flex-col max-md:items-start max-md:gap-0 max-md:py-2.5">
      <p
        class="mx-0 my-3 font-mono text-3xs leading-relaxed text-stone-300 max-md:my-1 max-md:text-[8px]"
        data-status
        role="status"
        aria-live="polite"
      >
        {{ stageNumber(stageIndex) }} / {{ step.name }} · {{ step.status }}
      </p><div class="flex shrink-0 items-center gap-4 max-md:w-full max-md:justify-end max-md:gap-5">
        <button
          type="button"
          class="flex items-center gap-2 border-0 bg-transparent px-0 py-3 font-mono text-2xs text-background hover:text-accent-soft max-md:py-2.5"
          data-play
          :aria-label="`${playLabel} animation`"
          :hidden="atCheckpoint"
          @click="togglePlayback"
        >
          {{ paused ? '▶' : 'Ⅱ' }} <span>{{ playLabel }}</span>
        </button><button
          ref="replayButton"
          type="button"
          class="flex items-center gap-2 border-0 bg-transparent px-0 py-3 font-mono text-2xs text-background hover:text-accent-soft max-md:py-2.5"
          data-replay
          @click="replay"
        >
          <span aria-hidden="true">↺</span> Replay
        </button><button
          type="button"
          class="flex items-center gap-2 border-0 bg-orange-400 px-3 py-2.5 font-mono text-2xs font-bold text-foreground hover:bg-orange-300"
          data-approve
          :hidden="currentStage !== 'review'"
          @click="approve"
        >
          Approve demo change <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
@reference "../../assets/tailwind.css";

.track {
  fill: none;
  @apply stroke-stone-600;
  stroke-width: 2;
  stroke-dasharray: 3 4;
}

.track-active {
  fill: none;
  stroke: var(--color-accent-soft);
  stroke-width: 2;
  stroke-dasharray: 820;
  stroke-dashoffset: 820;
  transition: stroke-dashoffset 0.5s;
}

.moving-packet {
  fill: none;
  @apply stroke-orange-400;
  stroke-width: 5;
  stroke-dasharray: 12 808;
  animation: packet 3.6s linear infinite;
}

.workflow-board[data-paused="true"] .moving-packet {
  animation-play-state: paused;
  opacity: 0;
}

.workflow-board[data-stage="1"] .track-active { stroke-dashoffset: 615; }
.workflow-board[data-stage="2"] .track-active { stroke-dashoffset: 410; }
.workflow-board[data-stage="3"] .track-active { stroke-dashoffset: 205; }
.workflow-board[data-stage="4"] .track-active { stroke-dashoffset: 0; }

@keyframes packet {
  from { stroke-dashoffset: 0; }
  to { stroke-dashoffset: -820; }
}

.stage {
  transition: background 0.3s, border-color 0.3s, transform 0.3s;
}

.stage:hover {
  transform: translateY(-3px);
}

.stage.is-current {
  @apply border-accent-soft bg-accent-soft text-foreground shadow-[0.25rem_0.25rem_0] shadow-black/20;
  transform: translateY(-6px);
}

.stage.is-complete {
  @apply border-emerald-700 bg-emerald-950 text-emerald-100;
}

.stage.is-current .stage-icon {
  @apply text-accent;
}

.workflow-board[data-stage="3"] .stage.is-current {
  @apply border-orange-400 bg-orange-400;
}

.workflow-board[data-stage="3"] .stage.is-current .stage-icon {
  @apply text-foreground;
}

.icon-build {
  @apply font-mono text-2xl leading-none max-md:text-lg;
}

@media (width < 48rem) {
  .stage {
    transform: none !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  .moving-packet {
    display: none;
  }
}
</style>
