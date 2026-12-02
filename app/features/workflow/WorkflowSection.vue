<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';

const stages = [
  {
    name: 'Define',
    role: 'HUMAN',
    iconClass: 'icon-intent',
    icon: '◎',
    caption: 'Intent + acceptance',
    state: 'IN PROGRESS',
    kicker: 'YOU SET THE DIRECTION',
    title: 'Start with a well-shaped task.',
    body: 'Define the desired change, its scope, and what success looks like before an agent starts work.',
    type: 'ISSUE',
    file: 'task-001.md',
    lines: [
      'Clear intent.',
      'Explicit boundaries.',
      'Acceptance criteria.',
    ],
    footer: 'Ready for an agent',
    status: 'You set the direction',
  },
  {
    name: 'Build',
    role: 'AGENT',
    iconClass: 'icon-build',
    icon: '</>',
    caption: 'An isolated workspace',
    state: 'IN PROGRESS',
    kicker: 'AN AGENT GETS TO WORK',
    title: 'One task. Its own workspace.',
    body: 'The agent implements the change in isolation, using a separate identity and access scoped to its work.',
    type: 'WORKSPACE',
    file: 'agent/task-001',
    lines: [
      'Task context loaded.',
      'Changes in progress.',
      'Branch ready for checks.',
    ],
    footer: 'Agent execution',
    status: 'An agent builds the change',
  },
  {
    name: 'Verify',
    role: 'AUTOMATION',
    iconClass: 'icon-check',
    icon: '✓',
    caption: 'Checks + evidence',
    state: 'IN PROGRESS',
    kicker: 'BRING BACK THE EVIDENCE',
    title: 'Make the work inspectable.',
    body: 'Automated checks and a reviewable diff provide evidence for the next decision. Failed checks send the work back for revision.',
    type: 'CHECKS',
    file: 'verification.txt',
    lines: [
      'Tests and build results.',
      'A reviewable diff.',
      'Notes on what changed.',
    ],
    footer: 'Evidence for review',
    status: 'Checks produce review evidence',
  },
  {
    name: 'Review',
    role: 'HUMAN',
    iconClass: 'icon-review',
    icon: '⊞',
    caption: 'A deliberate checkpoint',
    state: 'NEEDS YOU',
    kicker: 'A HUMAN CHECKPOINT',
    title: 'This is where you decide.',
    body: 'Inspect the change and its evidence. Request revisions or approve it. This demo waits here until you choose to continue.',
    type: 'PULL REQUEST',
    file: 'change-001.diff',
    lines: [
      'Change ready to inspect.',
      'Evidence attached.',
      'Human approval required.',
    ],
    footer: 'Waiting for your review',
    status: 'Waiting for human approval',
  },
  {
    name: 'Merge',
    role: 'HUMAN',
    iconClass: 'icon-merge',
    icon: '↗',
    caption: 'An approved change',
    state: 'MERGED',
    kicker: 'AN APPROVED CHANGE LANDS',
    title: 'The outcome stays yours.',
    body: 'An approved change can merge through the repository’s existing controls. The next task starts with what you learned.',
    type: 'MERGED',
    file: 'task-001 → main',
    lines: [
      'Review complete.',
      'Change approved.',
      'Ready for the next task.',
    ],
    footer: 'Demo complete',
    status: 'Approved change merged · Demo complete',
  },
] as const;

const reviewStage = 3;
const mergeStage = 4;
const stageDurationMs = 3600;

const board = useTemplateRef<HTMLElement>('board');
const replayButton = useTemplateRef<HTMLButtonElement>('replayButton');
const currentStage = ref(0);
const paused = ref(false);
const step = computed(() => stages[currentStage.value]!);
const atCheckpoint = computed(() => currentStage.value >= reviewStage);
const playLabel = computed(() => paused.value ? 'Play' : 'Pause');

let visible = false;
let timer: ReturnType<typeof setTimeout> | undefined;
let motion: MediaQueryList | undefined;
let observer: IntersectionObserver | undefined;

function stageNumber (index: number) {
  return String(index + 1).padStart(2, '0');
}

function stageState (index: number) {
  if (index < currentStage.value) {
    return 'COMPLETE';
  }
  if (index > currentStage.value) {
    return 'QUEUED';
  }
  return step.value.state;
}

function schedule () {
  clearTimeout(timer);
  // Automatic playback stops at Review until the visitor approves the demo change.
  if (!paused.value && visible && !document.hidden && !atCheckpoint.value) {
    timer = setTimeout(() => showStage(currentStage.value + 1), stageDurationMs);
  }
}

function showStage (index: number) {
  currentStage.value = index;
  schedule();
}

function selectStage (index: number) {
  paused.value = true;
  showStage(index);
}

function togglePlayback () {
  paused.value = !paused.value;
  schedule();
}

function replay () {
  paused.value = motion?.matches ?? false;
  showStage(0);
}

async function approve () {
  if (currentStage.value === reviewStage) {
    selectStage(mergeStage);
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
    <div
      ref="board"
      class="workflow-board"
      data-workflow
      :data-stage="currentStage"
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
          :key="item.name"
          type="button"
          class="stage"
          :class="{
            'is-current': index === currentStage,
            'is-complete': index < currentStage,
          }"
          :data-stage-button="index"
          :aria-pressed="index === currentStage"
          @click="selectStage(index)"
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
            <span class="artifact-type" data-artifact-type>{{ step.type }}</span><span data-artifact-id>{{ step.file }}</span><span aria-hidden="true">↗</span>
          </div><p class="artifact-content" data-artifact-content>
            <template v-for="(line, index) in step.lines" :key="line">
              <br v-if="index > 0">{{ line }}
            </template>
          </p><div class="artifact-footer">
            <span class="square-dot" /><span data-artifact-footer>{{ step.footer }}</span>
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
          {{ stageNumber(currentStage) }} / {{ step.name }} · {{ step.status }}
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
            :hidden="currentStage !== reviewStage"
            @click="approve"
          >
            Approve demo change <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
    <p class="diagram-caption">
      <span>FIG. 01 — AUTONOMY WITH CHECKPOINTS</span><span>Click any stage to explore. The demo pauses for human review.</span>
    </p>
  </section>
</template>
