<script setup lang="ts">
import { mountIsolation } from '~/features/isolation/scroll-animation.mjs';

const lanes = [
  {
    role: 'planner',
    sprite: {
      src: '/images/agents/planner-v2.png',
      alt: 'Purple pixel goose, the planner',
    },
    permissions: ['contents: read', 'issues: read'],
    access: 'READ',
  },
  {
    role: 'coder',
    sprite: {
      src: '/images/agents/coder.png',
      alt: 'Teal pixel goose, the coder',
    },
    permissions: [
      'contents: write',
      'pull_requests: write',
      'issues: read',
    ],
    access: 'WRITE',
  },
  {
    role: 'reviewer',
    sprite: {
      src: '/images/agents/reviewer-pink-v2.png',
      alt: 'Pink pixel goose, the proposed reviewer',
    },
    permissions: ['contents: read', 'pull_requests: write'],
  },
] as const;

const figure = useTemplateRef<HTMLElement>('figure');
let stopAnimation: (() => void) | undefined;

onMounted(() => {
  if (figure.value) {
    stopAnimation = mountIsolation(figure.value);
  }
});

onBeforeUnmount(() => stopAnimation?.());
</script>

<template>
  <section id="isolation" class="page-shell pt-20 max-md:pt-12" aria-labelledby="isolation-title">
    <div class="mb-10 flex items-center justify-between gap-12 max-md:mb-6 max-md:block">
      <div>
        <p class="eyebrow">
          01 / Isolated by design
        </p>
        <h2 id="isolation-title" class="section-title text-5xl max-lg:text-4xl max-[481px]:text-3xl">
          Room to work.<br><span class="text-accent">Boundaries that hold.</span>
        </h2>
      </div>
      <div class="max-w-sm max-lg:max-w-xs max-md:mt-6 max-md:max-w-md">
        <p class="m-0 mb-4 text-base/relaxed text-muted-foreground max-md:text-sm">
          Each goose gets its own workspace and role-scoped access. The platform sets the permissions. A more persuasive prompt doesn’t change them.
        </p>
        <a class="inline-flex items-center gap-4 text-xs font-medium underline underline-offset-4 hover:text-accent" href="https://github.com/flok-ai/github-broker">Inside the GitHub broker <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
    <figure
      ref="figure"
      class="m-0 mt-10 max-md:mt-7"
      data-isolation
      aria-labelledby="isolation-caption"
    >
      <div class="mx-auto max-w-4xl border border-solid border-border bg-violet-100 px-8 pt-8 pb-6 max-lg:px-5 max-md:px-3 max-md:pt-6 max-md:pb-5 max-[481px]:px-1.5">
        <div
          class="mx-auto flex min-h-18 max-w-sm items-center justify-center gap-3.5 rounded-md border border-solid
          border-indigo-400 bg-indigo-100 px-4 py-3.5 text-indigo-900
          max-md:min-h-16 max-md:max-w-xs"
        >
          <svg
            class="h-7.5 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z" />
            <path d="m8 12 3 3 5-6" />
          </svg>
          <div>
            <strong class="block font-mono text-lg font-semibold tracking-tight max-md:text-base">flok platform</strong><span class="mt-2 block font-mono text-2xs leading-normal text-indigo-700 max-md:text-[8px]">GitHub broker · identity → policy → token</span>
          </div>
        </div>
        <p class="mx-0 mt-4 mb-2 text-center font-mono text-3xs leading-relaxed tracking-widest text-muted-foreground max-md:text-[7px] max-md:tracking-[0.6px]">
          ROLE-SCOPED TOKENS, ISSUED JUST IN TIME
        </p>
        <svg
          class="block h-10 w-full overflow-visible text-zinc-400 max-md:h-7.5"
          viewBox="0 0 900 45"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M450 0V15M150 45V15H750V45M450 15V45"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            vector-effect="non-scaling-stroke"
          />
          <polygon fill="currentColor" points="146,38 150,45 154,38" />
          <polygon fill="currentColor" points="446,38 450,45 454,38" />
          <polygon fill="currentColor" points="746,38 750,45 754,38" />
        </svg>
        <div class="grid grid-cols-3">
          <HomepageIsolationLane
            v-for="(lane, index) in lanes"
            :key="lane.role"
            v-bind="lane"
            :sprite-index="index"
          />
        </div>
        <div class="relative m-auto h-6 w-2/3 border-0 border-t border-solid border-zinc-400 after:absolute after:top-0 after:left-1/2 after:h-6 after:w-px after:bg-zinc-400 after:content-['']" aria-hidden="true" />
        <div class="m-auto w-55 rounded-md border border-solid border-border bg-card px-3 py-3.5 text-center max-md:w-50">
          <strong class="text-xl font-semibold max-md:text-lg">GitHub</strong><span class="mt-2 block font-mono text-3xs text-muted-foreground">Assigned repository only</span>
        </div>
        <div
          class="mt-6 flex items-center justify-center gap-6 font-mono text-3xs leading-relaxed text-muted-foreground
          max-md:mt-5 max-md:flex-wrap max-md:gap-3 max-md:text-[7px]
          max-[481px]:gap-2 [&>span]:flex [&>span]:items-center [&>span]:gap-1.5"
        >
          <span>
            <svg
              class="h-4 w-3.5 max-[481px]:w-3"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="8"
                width="12"
                height="9"
                rx="2"
              />
              <path d="M6 8V6a4 4 0 0 1 8 0v2" />
            </svg>Separate workspaces</span><span class="before:mr-3 before:text-zinc-400 before:content-['·'] max-md:before:mr-0.5 max-[481px]:before:hidden">Role-scoped access</span><span class="before:mr-3 before:text-zinc-400 before:content-['·'] max-md:before:mr-0.5 max-[481px]:before:hidden">Expiring tokens</span>
        </div>
      </div>
      <figcaption id="isolation-caption" class="mx-auto mt-5 max-w-4xl">
        <span class="font-mono text-3xs leading-relaxed tracking-[0.8px] text-accent max-md:text-[8px]">THE GEESE CAN HOP. THEIR PERMISSIONS STAY PUT.</span>
        <p class="m-0 mt-2 max-w-2xl text-2xs leading-relaxed text-muted-foreground">
          Planner and coder scopes reflect the current broker policy. <strong class="font-medium">*Reviewer is a proposed role</strong>; its permissions here are illustrative. Workspace isolation and token authorization are separate controls.
        </p>
      </figcaption>
    </figure>
  </section>
</template>
