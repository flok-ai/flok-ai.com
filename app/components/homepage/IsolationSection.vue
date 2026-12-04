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
  <section id="isolation" class="page-shell pt-[85px] max-[761px]:pt-[52px]" aria-labelledby="isolation-title">
    <div class="mb-[38px] flex items-center justify-between gap-[50px] max-[761px]:mb-[26px] max-[761px]:block">
      <div>
        <p class="eyebrow mb-5 max-[761px]:mb-5">
          01 / Isolated by design
        </p>
        <h2 id="isolation-title" class="section-title text-[44px] max-[1001px]:text-[37px] max-[761px]:text-[36px] max-[481px]:text-[32px]">
          Room to work.<br><span class="text-accent">Boundaries that hold.</span>
        </h2>
      </div>
      <div class="max-w-[340px] max-[1001px]:max-w-[285px] max-[761px]:mt-[22px] max-[761px]:max-w-[430px]">
        <p class="m-0 mb-[18px] text-[15px] leading-[1.75] text-muted-foreground max-[761px]:text-[14px]">
          Each goose gets its own workspace and role-scoped access. The platform sets the permissions. A more persuasive prompt doesn’t change them.
        </p>
        <a class="inline-flex items-center gap-4 text-[12px] font-medium underline underline-offset-4 hover:text-accent" href="https://github.com/flok-ai/github-broker">Inside the GitHub broker <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
    <figure
      ref="figure"
      class="m-0 mt-10 max-[761px]:mt-[27px]"
      data-isolation
      aria-labelledby="isolation-caption"
    >
      <div class="mx-auto max-w-[930px] border border-solid border-border bg-[#eeedf5] px-[30px] pt-8 pb-[26px] max-[1001px]:px-5 max-[761px]:px-3 max-[761px]:pt-6 max-[761px]:pb-5 max-[481px]:px-1.5">
        <div
          class="mx-auto flex min-h-[75px] max-w-[350px] items-center justify-center gap-[13px] rounded-md border-[1.5px] border-solid
          border-[#7770aa] bg-[#e4e4f7] px-[17px] py-3.5 text-[#414072]
          max-[761px]:min-h-[68px] max-[761px]:max-w-[310px]"
        >
          <svg
            class="h-[29px] w-[27px]"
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
            <strong class="block font-mono text-[19px] font-semibold tracking-[-0.8px] max-[761px]:text-[17px]">flok platform</strong><span class="mt-[7px] block font-mono text-[10px] leading-normal text-[#696586] max-[761px]:text-[8px]">GitHub broker · identity → policy → token</span>
          </div>
        </div>
        <p class="mx-0 mt-[17px] mb-[7px] text-center font-mono text-[9px] leading-[1.7] tracking-[1px] text-[#6f6884] max-[761px]:mt-[15px] max-[761px]:text-[7px] max-[761px]:tracking-[0.6px]">
          ROLE-SCOPED TOKENS, ISSUED JUST IN TIME
        </p>
        <svg
          class="block h-10 w-full overflow-visible text-[#9391a7] max-[761px]:h-[30px]"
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
        <div class="relative m-auto h-6 w-2/3 border-0 border-t border-solid border-[#aaa5b8] after:absolute after:top-0 after:left-1/2 after:h-6 after:w-px after:bg-[#aaa5b8] after:content-['']" aria-hidden="true" />
        <div class="m-auto w-[220px] rounded-[5px] border border-solid border-[#bcb7ca] bg-[#f8f7fb] px-3 py-3.5 text-center max-[761px]:w-[200px]">
          <strong class="text-[20px] font-semibold max-[761px]:text-[18px]">GitHub</strong><span class="mt-[7px] block font-mono text-[9px] text-[#767080]">Assigned repository only</span>
        </div>
        <div
          class="mt-[23px] flex items-center justify-center gap-[25px] font-mono text-[9px] leading-[1.6] text-[#6e687a]
          max-[761px]:mt-[19px] max-[761px]:flex-wrap max-[761px]:gap-3 max-[761px]:text-[7px]
          max-[481px]:gap-2 [&>span]:flex [&>span]:items-center [&>span]:gap-1.5"
        >
          <span>
            <svg
              class="h-[15px] w-[13px] max-[481px]:w-[11px]"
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
            </svg>Separate workspaces</span><span class="before:mr-3 before:text-[#aaa2ba] before:content-['·'] max-[761px]:before:mr-0.5 max-[481px]:before:hidden">Role-scoped access</span><span class="before:mr-3 before:text-[#aaa2ba] before:content-['·'] max-[761px]:before:mr-0.5 max-[481px]:before:hidden">Expiring tokens</span>
        </div>
      </div>
      <figcaption id="isolation-caption" class="mx-auto mt-5 max-w-[930px]">
        <span class="font-mono text-[9px] leading-[1.6] tracking-[0.8px] text-accent max-[761px]:text-[8px]">THE GEESE CAN HOP. THEIR PERMISSIONS STAY PUT.</span>
        <p class="m-0 mt-2 max-w-[690px] text-[11px] leading-[1.7] text-muted-foreground max-[761px]:text-[10px]">
          Planner and coder scopes reflect the current broker policy. <strong class="font-medium">*Reviewer is a proposed role</strong>; its permissions here are illustrative. Workspace isolation and token authorization are separate controls.
        </p>
      </figcaption>
    </figure>
  </section>
</template>
