<template>
  <section
    class="page-shell relative flex flex-col items-start gap-5 overflow-hidden bg-factory text-slate-50 px-6 py-7
    md:flex-row md:items-center md:justify-between md:gap-12 md:px-11 md:py-10"
    aria-labelledby="closing-title"
  >
    <div>
      <p class="eyebrow mb-3 text-3xs text-brand-teal">
        Still exploring. Always building.
      </p><h2 id="closing-title" class="section-title text-4xl">
        Come flock around.
      </h2><p class="mb-0 text-sm/relaxed text-slate-300">
        Follow the experiments, decisions, and work in progress.
      </p>
    </div>
    <UiButton as-child variant="highlight" size="action">
      <NuxtLink to="https://github.com/flok-ai" target="_blank">
        Explore Flok on GitHub <span aria-hidden="true">↗</span>
      </NuxtLink>
    </UiButton>
  </section>
</template>
