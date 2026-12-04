<template>
  <section
    class="page-shell relative flex flex-col items-start gap-5 overflow-hidden bg-accent-soft px-6 py-7
    min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between min-[761px]:gap-12 min-[761px]:px-11 min-[761px]:py-10"
    aria-labelledby="closing-title"
  >
    <div>
      <p class="eyebrow mb-[15px] text-[9px] max-[761px]:mb-[15px]">
        STILL EXPLORING. ALWAYS BUILDING.
      </p><h2 id="closing-title" class="section-title text-[42px] max-[761px]:text-[34px]">
        Come flock around.
      </h2><p class="mb-0 text-[13px] leading-[1.6] text-[#3b5e4d]">
        Follow the experiments, decisions, and work in progress.
      </p>
    </div>
    <UiButton as-child size="action">
      <NuxtLink to="https://github.com/flok-ai" target="_blank">
        Explore Flok on GitHub <span aria-hidden="true">↗</span>
      </NuxtLink>
    </UiButton>
  </section>
</template>
