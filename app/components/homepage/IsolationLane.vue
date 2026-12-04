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
  planner: '[--role:var(--color-violet-700)]',
  coder: '[--role:var(--color-accent)]',
  reviewer: '[--role:var(--color-pink-700)]',
};

const proposed = computed(() => props.role === 'reviewer');
</script>

<template>
  <div
    class="flex min-w-0 flex-col px-3 max-lg:px-2 max-md:px-1.5 max-[481px]:px-1"
    :class="roleColors[role]"
  >
    <div class="relative overflow-hidden rounded-md border border-solid border-(--role) bg-white">
      <div
        class="relative flex min-h-10 items-center gap-2 px-3 pt-4 max-lg:gap-1.5 max-lg:px-2
               max-md:min-h-9 max-md:gap-1.5 max-md:px-2 max-md:pt-3 max-[481px]:px-1.5"
      >
        <span class="size-2 shrink-0 bg-(--role) max-md:size-1.5" />
        <h3 class="m-0 font-mono text-base font-semibold text-(--role) max-lg:text-sm max-md:text-xs max-[481px]:text-2xs">
          {{ role }}
        </h3>
        <span
          v-if="proposed"
          class="ml-auto font-mono text-[7px] tracking-[0.4px] text-(--role) max-lg:text-[6px] max-md:absolute max-md:top-8 max-md:left-2 max-[481px]:left-1.5"
        >PROPOSED</span>
        <svg
          v-else
          class="ml-auto h-4 w-4 shrink-0 max-md:h-3.5 max-md:w-3 max-[481px]:w-2.5"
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
      <p class="m-0 mb-3 px-1.5 text-center font-mono text-3xs leading-normal text-muted-foreground max-md:text-[7px] max-md:tracking-[-0.2px] max-[481px]:text-[6px]">
        serviceAccount: {{ role }}{{ proposed ? '*' : '' }}
      </p>
    </div>

    <div
      class="relative m-auto h-6.5 w-px shrink-0 bg-(--role) after:absolute after:bottom-0 after:-left-1 after:size-2 after:rotate-45
        after:border-0 after:border-r after:border-b after:border-solid after:border-(--role) after:content-['']"
      aria-hidden="true"
    />
    <UiCard
      class="relative min-h-34 grow rounded-md border-border p-3 max-lg:p-2.5 max-md:min-h-33 max-md:px-2 max-md:py-2.5 max-[481px]:px-1.5"
      :class="{ 'border-dashed': proposed }"
    >
      <p
        class="m-0 mb-3 flex items-center gap-2 font-mono text-[8px] tracking-[0.5px] text-(--role)
               max-lg:gap-1 max-lg:text-[7px] max-md:mb-2.5 max-md:flex-wrap max-md:gap-1 max-md:tracking-[0.1px]"
      >
        <svg
          class="size-4.5 shrink-0 max-md:size-3.5 max-[481px]:hidden"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          aria-hidden="true"
        >
          <circle cx="8" cy="9" r="4" />
          <path d="m11 12 8 8m-3-3 2-2m-5-1 2-2" />
        </svg>{{ proposed ? 'PROPOSED TOKEN' : 'JIT TOKEN' }} <span v-if="access" class="ml-auto border border-solid border-current px-1 py-1 text-[7px] max-lg:text-[6px] max-md:ml-0 max-[481px]:ml-auto">{{ access }}</span>
      </p>
      <ul class="m-0 list-none p-0 font-mono text-2xs leading-[1.9] wrap-anywhere text-muted-foreground max-md:text-3xs max-[481px]:text-[8px]">
        <li v-for="permission in permissions" :key="permission">
          {{ permission }}
        </li>
      </ul>
      <p v-if="proposed" class="m-0 mt-2 font-mono text-[8px] text-muted-foreground max-md:text-[7px] max-[481px]:text-[6px]">
        Illustrative policy
      </p>
    </UiCard>
    <div class="m-auto h-6 w-px shrink-0 bg-zinc-400" aria-hidden="true" />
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
  border-bottom: 1px solid var(--color-border);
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
