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
    class="workflow-board relative border border-solid border-foreground bg-foreground px-[30px] pt-[26px] text-background
      shadow-[6px_6px_0_#d9ddd0]
      max-[761px]:px-4 max-[761px]:pt-5 max-[761px]:shadow-[4px_4px_0_#d9ddd0]"
    data-workflow
    :data-stage="stageIndex"
    :data-paused="paused || atCheckpoint"
  >
    <div class="flex items-center justify-between gap-5 font-mono text-[10px] tracking-[1px] max-[761px]:items-start max-[761px]:gap-2 max-[761px]:text-[8px]">
      <div class="flex items-center gap-2.5 max-[761px]:gap-1.5">
        <span class="size-1.5 bg-accent-soft" /><span>FROM INTENT TO CHANGE</span><span class="ml-1 text-[#a6ada2] max-[761px]:hidden">/ 001</span>
      </div><span class="text-[8px] tracking-[0.7px] text-[#abb3a6] max-[761px]:max-w-[70px] max-[761px]:text-right max-[761px]:text-[6px] max-[761px]:leading-normal">ILLUSTRATIVE WORKFLOW</span>
    </div>
    <div
      class="relative mt-10 mb-8 grid grid-cols-5 gap-3.5 max-[761px]:my-[25px] max-[761px]:grid-cols-1 max-[761px]:gap-2"
      data-pipeline
      role="group"
      aria-label="Explore workflow stages"
    >
      <svg
        class="absolute inset-x-0 top-[25px] h-20 w-full overflow-visible max-[761px]:hidden"
        viewBox="0 0 1000 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      ><path class="track" d="M90 40H910" /><path class="track-active" d="M90 40H910" /><path class="moving-packet" d="M90 40H910" /></svg>
      <button
        v-for="(item, index) in stages"
        :key="item.id"
        type="button"
        class="stage relative flex min-h-[185px] flex-col border border-solid border-[#566151] bg-[#283127] px-3.5 pt-3.5 pb-3 text-left text-[#d7ddcf]
               hover:border-accent-soft max-[1101px]:px-[9px] max-[1101px]:py-3
               max-[761px]:grid max-[761px]:min-h-[76px] max-[761px]:grid-cols-[32px_1fr_75px] max-[761px]:gap-x-3 max-[761px]:gap-y-1 max-[761px]:px-3 max-[761px]:py-[11px]
               max-[371px]:grid-cols-[26px_1fr_60px] max-[371px]:gap-1.5"
        :class="{
          'is-current': item.id === currentStage,
          'is-complete': index < stageIndex,
        }"
        :data-stage-button="index"
        :aria-pressed="item.id === currentStage"
        @click="selectStage(item.id)"
      >
        <span data-stage-role class="font-mono text-[8px] tracking-[0.3px] whitespace-nowrap max-[1101px]:text-[7px] max-[761px]:col-start-2 max-[371px]:text-[6px]">{{ stageNumber(index) }} / {{ item.role }}</span>
        <span
          class="stage-icon mt-[22px] mb-5 flex h-[34px] items-center text-[36px] leading-none text-accent-soft
          max-[761px]:col-start-1 max-[761px]:row-[1/4] max-[761px]:m-0 max-[761px]:h-auto max-[761px]:text-[27px]"
          :class="item.iconClass"
          aria-hidden="true"
        >{{ item.icon }}</span>
        <span data-stage-name class="mb-1.5 text-[21px] font-medium tracking-[-0.5px] max-[761px]:col-start-2 max-[761px]:m-0 max-[761px]:text-[18px]">{{ item.name }}</span>
        <span data-stage-caption class="text-[10px] leading-normal opacity-80 max-[1101px]:text-[9px] max-[761px]:col-start-2 max-[761px]:text-[10px] max-[371px]:text-[9px]">{{ item.caption }}</span>
        <span
          data-stage-state
          class="mt-[17px] block border-0 border-t border-solid border-current pt-[9px] font-mono text-[7px] tracking-[0.6px] opacity-70
          max-[761px]:col-start-3 max-[761px]:row-[1/4] max-[761px]:m-0 max-[761px]:self-center max-[761px]:border-t-0 max-[761px]:p-0
          max-[761px]:text-right"
        >{{ stageState(index) }}</span>
      </button>
    </div>
    <div
      class="grid min-h-[230px] grid-cols-[1.4fr_1fr] gap-[55px] border-0 border-t border-solid border-[#4b5748] py-[26px]
      max-[1101px]:gap-[30px]
      max-[761px]:min-h-0 max-[761px]:grid-cols-1 max-[761px]:gap-[22px] max-[761px]:py-[23px]"
    >
      <div>
        <p class="m-0 mb-[15px] font-mono text-[8px] tracking-[1px] text-accent-soft" data-detail-kicker>
          {{ step.kicker }}
        </p><h3 data-detail-title class="m-0 mb-[13px] text-[24px] font-normal tracking-[-0.6px] max-[761px]:text-[22px]">
          {{ step.title }}
        </h3><p data-detail-body class="m-0 max-w-[410px] text-[13px] leading-[1.8] text-[#b7bfb1] max-[761px]:text-[12px]">
          {{ step.body }}
        </p>
      </div><div class="-rotate-1 self-start border border-solid border-[#b8c2ae] bg-[#f1f0f6] px-[15px] py-[13px] text-foreground max-[761px]:rotate-none">
        <div class="flex items-center gap-2.5 border-0 border-b border-solid border-[#d1cedb] pb-[11px] font-mono text-[8px] max-[761px]:text-[9px]">
          <span class="bg-[#d8e9dc] px-[5px] py-1 text-[7px] text-[#234c3c]" data-artifact-type>{{ step.artifact.type }}</span><span data-artifact-id>{{ step.artifact.file }}</span><span class="ml-auto" aria-hidden="true">↗</span>
        </div><p class="mx-0 my-3 font-mono text-[11px] leading-[1.9]" data-artifact-content>
          <template v-for="(line, index) in step.artifact.lines" :key="index">
            <br v-if="index > 0">{{ line }}
          </template>
        </p><div class="flex items-center gap-[7px] font-mono text-[8px] text-[#576a56]">
          <span class="square-dot size-[5px]" /><span data-artifact-footer>{{ step.artifact.footer }}</span>
        </div>
      </div>
    </div>
    <div class="flex min-h-[61px] items-center justify-between gap-5 border-0 border-t border-solid border-[#4b5748] max-[761px]:flex-col max-[761px]:items-start max-[761px]:gap-0 max-[761px]:py-2.5">
      <p
        class="mx-0 my-3 font-mono text-[9px] leading-[1.6] text-[#c3d3be] max-[761px]:my-1 max-[761px]:text-[8px]"
        data-status
        role="status"
        aria-live="polite"
      >
        {{ stageNumber(stageIndex) }} / {{ step.name }} · {{ step.status }}
      </p><div class="flex shrink-0 items-center gap-4 max-[761px]:w-full max-[761px]:justify-end max-[761px]:gap-5">
        <button
          type="button"
          class="flex items-center gap-[7px] border-0 bg-transparent px-0 py-3 font-mono text-[10px] text-background hover:text-accent-soft max-[761px]:py-2.5"
          data-play
          :aria-label="`${playLabel} animation`"
          :hidden="atCheckpoint"
          @click="togglePlayback"
        >
          {{ paused ? '▶' : 'Ⅱ' }} <span>{{ playLabel }}</span>
        </button><button
          ref="replayButton"
          type="button"
          class="flex items-center gap-[7px] border-0 bg-transparent px-0 py-3 font-mono text-[10px] text-background hover:text-accent-soft max-[761px]:py-2.5"
          data-replay
          @click="replay"
        >
          <span aria-hidden="true">↺</span> Replay
        </button><button
          type="button"
          class="flex items-center gap-[7px] border-0 bg-focus px-3 py-[9px] font-mono text-[10px] font-bold text-foreground hover:bg-[#fa9867]"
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
  stroke: #526052;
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
  stroke: var(--color-focus);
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
  @apply border-accent-soft bg-accent-soft text-foreground shadow-[4px_4px_0_#0003];
  transform: translateY(-6px);
}

.stage.is-complete {
  @apply border-[#73917a] bg-[#354a3b] text-[#d7edda];
}

.stage.is-current .stage-icon {
  @apply text-accent;
}

.workflow-board[data-stage="3"] .stage.is-current {
  @apply border-focus bg-focus;
}

.workflow-board[data-stage="3"] .stage.is-current .stage-icon {
  @apply text-foreground;
}

.icon-build {
  @apply font-mono text-[26px] leading-[normal] max-[761px]:text-[19px];
}

@media (width <= 760px) {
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
