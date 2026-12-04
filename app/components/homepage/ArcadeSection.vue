<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';
import { createRoomCanvas } from '~/features/arcade/room-canvas';
import { doorFrame, duration, narration, stills } from '~/features/arcade/timeline';
import type { ArcadeFrame } from '~/features/arcade/timeline';

const scene = useTemplateRef<HTMLElement>('scene');
const canvas = useTemplateRef<HTMLCanvasElement>('canvas');
const paused = ref(false);
const reducedMotion = ref(false);
const finished = ref(false);
const phase = ref<number>();
const role = ref<ArcadeFrame['role']>();
const playText = computed(() => {
  if (finished.value) {
    return '▶ Play again';
  }
  return paused.value ? '▶ Play' : 'Ⅱ Pause';
});
const playLabel = computed(() => {
  if (phase.value === undefined) {
    return 'Pause door animation';
  }
  return paused.value ? 'Play room animation' : 'Pause room animation';
});
const status = computed(() => phase.value === undefined ? '01 / Collect a role-scoped token.' : narration[phase.value]);

let renderer: ReturnType<typeof createRoomCanvas>;
let intersection: IntersectionObserver | undefined;
let sizes: ResizeObserver | undefined;
let media: MediaQueryList | undefined;
let visible = false;
let elapsed = 0;
let frameId: number | undefined;
let lastTime: number | undefined;

function draw () {
  const frame = doorFrame(elapsed);
  renderer?.draw(frame);
  phase.value = frame.phase;
  role.value = frame.role;
  finished.value = elapsed >= duration;
}

function resize () {
  renderer?.resize(window.devicePixelRatio);
  draw();
}

function canAnimate () {
  return renderer && visible && !paused.value && !reducedMotion.value && !document.hidden && elapsed < duration;
}

function stopFrame () {
  if (frameId !== undefined) {
    cancelAnimationFrame(frameId);
    frameId = undefined;
  }
  lastTime = undefined;
}

function schedule () {
  if (frameId === undefined && canAnimate()) {
    frameId = requestAnimationFrame(tick);
  }
}

function tick (now: number) {
  frameId = undefined;
  if (!canAnimate()) {
    lastTime = undefined;
    return;
  }
  if (lastTime !== undefined) {
    // Limit catch-up to avoid jumping ahead after a slow frame.
    elapsed = Math.min(duration, elapsed + Math.min(now - lastTime, 100) / 1000);
  }
  lastTime = now;
  if (elapsed >= duration) {
    paused.value = true;
  }
  draw();
  schedule();
}

function reschedule () {
  stopFrame();
  schedule();
}

function updatePlayback () {
  stopFrame();
  draw();
  schedule();
}

function toggle () {
  if (!renderer || reducedMotion.value) {
    return;
  }
  if (finished.value) {
    elapsed = 0;
  }
  paused.value = !paused.value;
  updatePlayback();
}

function replay () {
  if (renderer) {
    elapsed = 0;
    paused.value = reducedMotion.value;
    updatePlayback();
  }
}

function nextScene () {
  if (renderer) {
    paused.value = true;
    elapsed = stills.find(time => time > elapsed + 0.01) ?? 0;
    updatePlayback();
  }
}

function onMotionChange () {
  reducedMotion.value = media?.matches ?? false;
  if (reducedMotion.value) {
    paused.value = true;
  }
  updatePlayback();
}

onMounted(() => {
  if (!scene.value || !canvas.value) {
    return;
  }
  renderer = createRoomCanvas(canvas.value);
  if (!renderer) {
    return;
  }

  media = window.matchMedia('(prefers-reduced-motion: reduce)');
  reducedMotion.value = media.matches;
  paused.value = reducedMotion.value;
  media.addEventListener('change', onMotionChange);
  document.addEventListener('visibilitychange', reschedule);

  intersection = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    reschedule();
  }, { threshold: 0.2 });
  sizes = new ResizeObserver(resize);
  intersection.observe(scene.value);
  sizes.observe(canvas.value);
  resize();
});

onBeforeUnmount(() => {
  stopFrame();
  intersection?.disconnect();
  sizes?.disconnect();
  media?.removeEventListener('change', onMotionChange);
  document.removeEventListener('visibilitychange', reschedule);
  renderer = undefined;
});
</script>

<template>
  <section id="doors" class="page-shell" aria-labelledby="doors-title">
    <div class="mb-6 md:mb-8">
      <p class="eyebrow">
        JUST-IN-TIME ACCESS
      </p>
      <h2 id="doors-title" class="section-title">
        Same repositories.<br><span class="text-accent">Different permissions.</span>
      </h2>
      <p class="section-copy mt-3 mb-0 max-w-[65ch]">
        Each agent gets a short-lived GitHub token when its task starts, scoped to its role and one repository. The planner can read code. The coder can also push changes and open pull requests.
      </p>
    </div>
    <div
      ref="scene"
      class="mx-auto max-w-[1150px] border border-solid border-[#45495d] bg-[#191d29] text-[#f0eef8]"
      data-doors
      :data-door-phase="phase"
      :data-agent-role="role"
    >
      <div class="overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#bd9af5]" tabindex="0" aria-label="Arcade room map. Scroll horizontally on small screens.">
        <canvas
          ref="canvas"
          class="doors-canvas block h-auto w-full min-w-[720px]"
          data-doors-canvas
          role="img"
          aria-labelledby="doors-title doors-description"
        >Two geese exchange Kubernetes identities for separate keys and work across connected platform and GitHub rooms.</canvas>
      </div>
      <p id="doors-description" class="sr-only">
        Purple planner and teal coder geese receive Kubernetes identities from a ceiling pipe and insert them into the Credential Exchange. The role display flashes in the agent’s color, then a separate pipe drops a matching repository-scoped key. They walk through connected Flok Platform and GitHub rooms. The planner may read repo-a but is bounced from writing code. The coder may read and write code and write pull requests in repo-a; its key is rejected at repo-b. The planner returns without a key, claims “I’m a coder,” and hears “K8s says: planner.” It exits through the bottom of the connecting corridor without new credentials. This illustrates authorization, not a live GitHub connection. Use Pause or Next scene to explore still frames.
      </p>
      <div class="flex min-h-[72px] justify-center border-0 border-t border-solid border-[#393b4d] px-6 py-[17px] max-[761px]:px-[15px] max-[761px]:py-[13px]">
        <p
          class="sr-only"
          data-door-status
          role="status"
          aria-live="polite"
        >
          {{ status }}
        </p>
        <div class="flex shrink-0 items-center justify-center gap-[30px]">
          <UiButton
            type="button"
            variant="arcade"
            size="arcade"
            data-door-play
            :aria-label="playLabel"
            :disabled="reducedMotion"
            @click="toggle"
          >
            {{ playText }}
          </UiButton><UiButton
            type="button"
            variant="arcade"
            size="arcade"
            data-door-next
            @click="nextScene"
          >
            Next scene →
          </UiButton><UiButton
            type="button"
            variant="arcade"
            size="arcade"
            data-door-replay
            @click="replay"
          >
            ↺ Replay
          </UiButton>
        </div>
      </div>
    </div>
    <HomepageArcadeDiagrams />
  </section>
</template>

<style scoped>
.doors-canvas {
  image-rendering: pixelated;
}
</style>
