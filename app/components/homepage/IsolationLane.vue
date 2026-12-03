<script setup lang="ts">
const props = defineProps<{
  role: 'planner' | 'coder' | 'reviewer'
  sprite: {
    src: string
    alt: string
  }
  spriteIndex: number
  permissions: readonly string[]
  access?: 'READ' | 'WRITE'
}>();

const roleColors = {
  planner: '[--role:#6155b4]',
  coder: '[--role:#007c78]',
  reviewer: '[--role:#b44c7a]',
};

const proposed = computed(() => props.role === 'reviewer');
</script>

<template>
  <div
    class="flex min-w-0 flex-col px-3 max-[1001px]:px-[9px] max-[761px]:px-1.5 max-[481px]:px-1"
    :class="roleColors[role]"
  >
    <div class="relative overflow-hidden rounded-md border-[1.5px] border-solid border-(--role) bg-white">
      <div
        class="relative flex min-h-10 items-center gap-2 px-[13px] pt-[15px] max-[1001px]:gap-1.5 max-[1001px]:px-2.5
               max-[761px]:min-h-9 max-[761px]:gap-[5px] max-[761px]:px-2 max-[761px]:pt-3 max-[481px]:px-1.5"
      >
        <span class="size-[7px] shrink-0 bg-(--role) max-[761px]:size-[5px]" />
        <h3 class="m-0 font-mono text-[16px] font-semibold text-(--role) max-[1001px]:text-[14px] max-[761px]:text-[13px] max-[481px]:text-[11px]">
          {{ role }}
        </h3>
        <span
          v-if="proposed"
          class="ml-auto font-mono text-[7px] tracking-[0.4px] text-(--role) max-[1001px]:text-[6px] max-[761px]:absolute max-[761px]:top-8 max-[761px]:left-2 max-[481px]:left-1.5"
        >PROPOSED</span>
        <svg
          v-else
          class="ml-auto h-4 w-[15px] shrink-0 max-[761px]:h-[13px] max-[761px]:w-3 max-[481px]:w-2.5"
          viewBox="0 0 20 20"
          fill="none"
          stroke="var(--role)"
          stroke-width="1.6"
          aria-label="Separate workspace"
          role="img"
        >
          <rect
            x="4"
            y="8"
            width="12"
            height="9"
            rx="2"
          />
          <path d="M6 8V6a4 4 0 0 1 8 0v2" />
        </svg>
      </div>
      <div class="goose-enclosure">
        <div class="goose-sprite" :data-goose="spriteIndex">
          <img
            :src="sprite.src"
            :alt="sprite.alt"
            width="1254"
            height="1254"
            loading="lazy"
          >
        </div><span class="pod-floor" aria-hidden="true" />
      </div>
      <p class="m-0 mb-3 px-[5px] text-center font-mono text-[9px] leading-normal text-[#787280] max-[761px]:text-[7px] max-[761px]:tracking-[-0.2px] max-[481px]:text-[6px]">
        serviceAccount: {{ role }}{{ proposed ? '*' : '' }}
      </p>
    </div>

    <div
      class="relative m-auto h-[26px] w-px shrink-0 bg-(--role) after:absolute after:bottom-0 after:-left-[3px] after:size-[7px] after:rotate-45
        after:border-0 after:border-r after:border-b after:border-solid after:border-(--role) after:content-['']"
      aria-hidden="true"
    />
    <UiCard
      class="relative min-h-[134px] grow rounded-[5px] border-[#d2cedd] p-3 max-[1001px]:p-2.5 max-[761px]:min-h-[132px] max-[761px]:px-2 max-[761px]:py-[9px] max-[481px]:px-1.5"
      :class="{ 'border-dashed': proposed }"
    >
      <p
        class="m-0 mb-3 flex items-center gap-[7px] font-mono text-[8px] tracking-[0.5px] text-(--role)
               max-[1001px]:gap-1 max-[1001px]:text-[7px] max-[761px]:mb-[9px] max-[761px]:flex-wrap max-[761px]:gap-[3px] max-[761px]:tracking-[0.1px]"
      >
        <svg
          class="size-[17px] shrink-0 max-[761px]:size-[13px] max-[481px]:hidden"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          aria-hidden="true"
        >
          <circle cx="8" cy="9" r="4" />
          <path d="m11 12 8 8m-3-3 2-2m-5-1 2-2" />
        </svg>{{ proposed ? 'PROPOSED TOKEN' : 'JIT TOKEN' }} <span v-if="access" class="ml-auto border border-solid border-current px-1 py-[3px] text-[7px] max-[1001px]:text-[6px] max-[761px]:ml-0 max-[481px]:ml-auto">{{ access }}</span>
      </p>
      <ul class="m-0 list-none p-0 font-mono text-[11px] leading-[1.9] wrap-anywhere text-[#5c586b] max-[1001px]:text-[10px] max-[761px]:text-[9px] max-[481px]:text-[8px]">
        <li v-for="permission in permissions" :key="permission">
          {{ permission }}
        </li>
      </ul>
      <p v-if="proposed" class="m-0 mt-[7px] font-mono text-[8px] text-[#7c7585] max-[761px]:text-[7px] max-[481px]:text-[6px]">
        Illustrative policy
      </p>
    </UiCard>
    <div class="m-auto h-6 w-px shrink-0 bg-[#aaa5b8]" aria-hidden="true" />
  </div>
</template>

<style scoped>
/* The scroll controller moves the sprite inside this fixed clipping area. */
.goose-enclosure {
  height: 112px;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  contain: paint;
}

.goose-sprite {
  width: 95px;
  height: 95px;
  top: 17px;
  position: relative;
  left: 50%;
  margin-left: -47.5px;
  will-change: transform;
}

.goose-sprite img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  transform: scaleX(-1);
  image-rendering: pixelated;
}

.pod-floor {
  position: absolute;
  left: 18%;
  right: 18%;
  bottom: 16px;
  border-bottom: 1px solid #d8d5de;
  z-index: -1;
}

@media (width <= 760px) {
  .goose-enclosure { height: 100px; }

  .goose-sprite {
    width: 80px;
    height: 80px;
    margin-left: -40px;
    top: 20px;
  }
}

@media (width <= 480px) {
  .goose-enclosure { height: 96px; }

  .goose-sprite {
    width: 73px;
    height: 73px;
    margin-left: -36.5px;
    top: 23px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .goose-sprite {
    transform: none !important;
    will-change: auto;
  }
}
</style>
