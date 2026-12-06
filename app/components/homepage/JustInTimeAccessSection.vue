<script setup lang="ts">
import { createArcadeCanvas, tokenArt } from '~/features/arcade/scene-canvas';
import { arcadeScenes, field } from '~/features/arcade/timeline';

const viewport = useTemplateRef<HTMLElement>('viewport');
const canvas = useTemplateRef<HTMLCanvasElement>('canvas');
const paused = ref(false);
const reducedMotion = ref(false);
const sceneIndex = ref(0);
const finished = ref(false);
const scene = computed(() => arcadeScenes[sceneIndex.value]!);
const playText = computed(() => {
  if (finished.value) {
    return '▶ Play again';
  }
  return paused.value ? '▶ Play' : 'Ⅱ Pause';
});
const playLabel = computed(() => finished.value ? 'Play arcade animation again' : paused.value ? 'Play arcade animation' : 'Pause arcade animation');

let renderer: ReturnType<typeof createArcadeCanvas>;
let intersection: IntersectionObserver | undefined;
let sizes: ResizeObserver | undefined;
let media: MediaQueryList | undefined;
let visible = false;
let poseIndex = 0;
let timer: ReturnType<typeof setTimeout> | undefined;

function draw () {
  renderer?.draw(scene.value, scene.value.poses[poseIndex]!);
}

function resize () {
  if (canvas.value && renderer) {
    renderer.resize(canvas.value.getBoundingClientRect().width, window.devicePixelRatio);
    draw();
  }
}

function stopTimer () {
  clearTimeout(timer);
  timer = undefined;
}

function schedule () {
  if (timer !== undefined || !renderer || !visible || document.hidden || paused.value || reducedMotion.value || finished.value) {
    return;
  }
  timer = setTimeout(advance, scene.value.poses[poseIndex]!.hold);
}

function advance () {
  timer = undefined;
  if (poseIndex < scene.value.poses.length - 1) {
    poseIndex++;
  } else if (sceneIndex.value < arcadeScenes.length - 1) {
    sceneIndex.value++;
    poseIndex = 0;
  } else {
    finished.value = true;
    return;
  }
  draw();
  schedule();
}

function reschedule () {
  stopTimer();
  schedule();
}

function showScene (index: number) {
  sceneIndex.value = index;
  poseIndex = 0;
  finished.value = false;
  draw();
  reschedule();
}

function toggle () {
  if (!renderer || reducedMotion.value) {
    return;
  }
  if (finished.value) {
    replay();
    return;
  }
  paused.value = !paused.value;
  reschedule();
}

function replay () {
  paused.value = reducedMotion.value;
  showScene(0);
}

function nextScene () {
  paused.value = true;
  showScene((sceneIndex.value + 1) % arcadeScenes.length);
}

function onMotionChange () {
  reducedMotion.value = media?.matches ?? false;
  if (reducedMotion.value) {
    paused.value = true;
  }
  reschedule();
}

onMounted(() => {
  if (!viewport.value || !canvas.value) {
    return;
  }
  renderer = createArcadeCanvas(canvas.value);
  if (!renderer) {
    return;
  }

  media = window.matchMedia('(prefers-reduced-motion: reduce)');
  onMotionChange();
  media.addEventListener('change', onMotionChange);
  document.addEventListener('visibilitychange', reschedule);

  intersection = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    reschedule();
  }, { threshold: 0.2 });
  sizes = new ResizeObserver(resize);
  intersection.observe(viewport.value);
  sizes.observe(viewport.value);
  resize();
  // Redraw even when playback is paused if the first frame used the fallback font.
  void document.fonts.ready.then(draw);
});

onBeforeUnmount(() => {
  stopTimer();
  intersection?.disconnect();
  sizes?.disconnect();
  media?.removeEventListener('change', onMotionChange);
  document.removeEventListener('visibilitychange', reschedule);
  renderer = undefined;
});
</script>

<template>
  <section id="doors" aria-labelledby="doors-title">
    <div class="bg-factory text-slate-50">
      <div class="page-shell pt-14 md:pt-20">
        <p class="eyebrow text-brand-teal">
          Just-in-time access
        </p>
        <h2 id="doors-title" class="section-title">
          Same repositories.<br><span class="text-brand-teal">Different permissions.</span>
        </h2>
        <div class="mt-5 mb-6 grid gap-6 text-base/relaxed text-slate-300 md:grid-cols-2 md:gap-10 lg:gap-16">
          <p class="m-0 max-w-prose">
            Each agent gets a short-lived GitHub token when its task starts, scoped to its role and one repository. The planner can read code. The coder can also push changes and open pull requests.
          </p>
          <div class="max-w-prose">
            <h3 class="m-0 text-base text-white">
              Why this matters
            </h3>
            <ul class="mt-2 mb-0 grid list-disc gap-2 ps-5">
              <li>
                <span class=" text-teal-200">Limit access as work scales across teams</span>. Give each agent only the permissions it needs for its step and repository.
              </li>
              <li>
                <span class=" text-teal-200">Give each change fresh eyes</span>. A reviewer agent working in a fresh sandbox can catch shortcuts such as tests disabled to make a build pass.
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div
        class="page-shell pb-6"
        data-doors
        :data-door-phase="sceneIndex"
        :data-agent-role="scene.role"
        :data-door-finished="finished"
      >
        <div class="flex flex-col items-start gap-2 font-mono text-xs text-slate-400">
          <span class="inline-flex items-center gap-2.5">
            <svg
              class="h-3 w-4 shrink-0 fill-sky-300"
              viewBox="0 0 30 18"
              aria-hidden="true"
              shape-rendering="crispEdges"
            >
              <path :d="tokenArt.key" fill-rule="evenodd" />
            </svg>
            GitHub access token
          </span>
          <span class="inline-flex items-center gap-2.5">
            <svg
              class="h-3 w-4 shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
              shape-rendering="crispEdges"
            >
              <path :d="tokenArt.coin" fill="#ffd273" />
              <path :d="tokenArt.letter" fill="#66421c" />
            </svg>
            Kubernetes identity token
          </span>
        </div>
        <div
          ref="viewport"
          class="overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-300"
          tabindex="0"
          role="region"
          aria-label="Arcade scene. Scroll horizontally on small screens."
        >
          <canvas
            ref="canvas"
            class="arcade-canvas block h-auto w-full min-w-3xl"
            :width="field.width"
            :height="field.height"
            data-doors-canvas
            role="img"
            aria-labelledby="doors-title doors-description"
          >The planner and coder show their Kubernetes identity tokens at the broker and receive separate GitHub access tokens.</canvas>
        </div>
        <p id="doors-description" class="sr-only">
          A purple planner goose and a teal coder goose ride out on a short conveyor carrying yellow Kubernetes identity coins. A token broker verifies each identity and returns a separate GitHub key. Both keep their coins. The planner can read code and is denied at the next door. The coder can read code, push changes, and open a pull request in repo-a. Use Pause or Next scene to explore still frames.
        </p>
        <p
          class="sr-only"
          data-door-status
          role="status"
          aria-live="polite"
        >
          {{ scene.narration }}
        </p>
        <div class="flex flex-wrap items-center justify-center gap-x-8 gap-y-1 border-0 border-t border-solid border-factory-divider pt-6 pb-2">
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
          </UiButton>
          <UiButton
            type="button"
            variant="arcade"
            size="arcade"
            data-door-next
            @click="nextScene"
          >
            Next scene →
          </UiButton>
          <UiButton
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
    <HomepageJustInTimeAccessDiagrams />
  </section>
</template>

<style scoped>
.arcade-canvas {
  aspect-ratio: 1248 / 248;
  image-rendering: pixelated;
}
</style>
