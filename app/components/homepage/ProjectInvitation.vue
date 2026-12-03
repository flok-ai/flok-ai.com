<template>
  <section class="closing-section page-shell flex flex-col items-start gap-5 px-6 py-7 min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between min-[761px]:gap-12 min-[761px]:px-11 min-[761px]:py-10" aria-labelledby="closing-title">
    <div>
      <p class="eyebrow">
        STILL EXPLORING. ALWAYS BUILDING.
      </p><h2 id="closing-title">
        Come flock around.
      </h2><p>Follow the experiments, decisions, and work in progress.</p>
    </div>
    <UiButton as-child size="action">
      <NuxtLink to="https://github.com/flok-ai" target="_blank">
        Explore Flok on GitHub <span aria-hidden="true">↗</span>
      </NuxtLink>
    </UiButton>
  </section>
</template>
