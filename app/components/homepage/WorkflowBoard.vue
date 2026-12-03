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
    class="workflow-board"
    data-workflow
    :data-stage="stageIndex"
    :data-paused="paused || atCheckpoint"
  >
    <div class="board-header">
      <div><span class="board-dot" /><span>FROM INTENT TO CHANGE</span><span class="board-version">/ 001</span></div><span class="demo-label">ILLUSTRATIVE WORKFLOW</span>
    </div>
    <div class="pipeline" role="group" aria-label="Explore workflow stages">
      <svg
        class="pipeline-line"
        viewBox="0 0 1000 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      ><path class="track" d="M90 40H910" /><path class="track-active" d="M90 40H910" /><path class="moving-packet" d="M90 40H910" /></svg>
      <button
        v-for="(item, index) in stages"
        :key="item.id"
        type="button"
        class="stage"
        :class="{
          'is-current': item.id === currentStage,
          'is-complete': index < stageIndex,
        }"
        :data-stage-button="index"
        :aria-pressed="item.id === currentStage"
        @click="selectStage(item.id)"
      >
        <span class="stage-number">{{ stageNumber(index) }} / {{ item.role }}</span>
        <span class="stage-icon" :class="item.iconClass" aria-hidden="true">{{ item.icon }}</span>
        <span class="stage-name">{{ item.name }}</span>
        <span class="stage-caption">{{ item.caption }}</span>
        <span class="stage-state">{{ stageState(index) }}</span>
      </button>
    </div>
    <div class="board-detail">
      <div class="detail-copy">
        <p class="detail-kicker" data-detail-kicker>
          {{ step.kicker }}
        </p><h3 data-detail-title>
          {{ step.title }}
        </h3><p data-detail-body>
          {{ step.body }}
        </p>
      </div><div class="artifact">
        <div class="artifact-top">
          <span class="artifact-type" data-artifact-type>{{ step.artifact.type }}</span><span data-artifact-id>{{ step.artifact.file }}</span><span aria-hidden="true">↗</span>
        </div><p class="artifact-content" data-artifact-content>
          <template v-for="(line, index) in step.artifact.lines" :key="index">
            <br v-if="index > 0">{{ line }}
          </template>
        </p><div class="artifact-footer">
          <span class="square-dot" /><span data-artifact-footer>{{ step.artifact.footer }}</span>
        </div>
      </div>
    </div>
    <div class="board-controls">
      <p
        class="workflow-status"
        data-status
        role="status"
        aria-live="polite"
      >
        {{ stageNumber(stageIndex) }} / {{ step.name }} · {{ step.status }}
      </p><div class="control-buttons">
        <button
          type="button"
          class="play-control"
          data-play
          :aria-label="`${playLabel} animation`"
          :hidden="atCheckpoint"
          @click="togglePlayback"
        >
          {{ paused ? '▶' : 'Ⅱ' }} <span>{{ playLabel }}</span>
        </button><button
          ref="replayButton"
          type="button"
          class="replay-control"
          data-replay
          @click="replay"
        >
          <span aria-hidden="true">↺</span> Replay
        </button><button
          type="button"
          class="approve-control"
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
