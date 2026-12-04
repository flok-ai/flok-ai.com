<template>
  <section class="bg-slate-200 dark:bg-slate-800" aria-labelledby="built-on-label">
    <div class="page-shell flex flex-col items-center gap-5 py-8 md:py-10">
      <div class="flex flex-wrap items-center justify-center gap-4 min-[371px]:gap-7 md:gap-15">
        <NuxtLink
          class="inline-flex items-center gap-2 text-xs font-medium tracking-tight hover:text-accent min-[371px]:text-sm md:gap-2.5 md:text-lg"
          to="https://kubernetes.io/"
          target="_blank"
          aria-label="Kubernetes"
        >
          <img
            class="shrink-0 object-contain max-md:h-8 max-md:w-7 max-[371px]:h-7 max-[371px]:w-6"
            src="/images/logos/kubernetes.svg"
            width="34"
            height="34"
            alt=""
          >
          <span>Kubernetes</span>
        </NuxtLink>
        <NuxtLink
          class="inline-flex items-center gap-2 text-xs font-medium tracking-tight hover:text-accent min-[371px]:text-sm md:gap-2.5 md:text-lg"
          to="https://argoproj.github.io/workflows/"
          target="_blank"
          aria-label="Argo Workflows"
        >
          <img
            class="shrink-0 object-contain max-md:h-8 max-md:w-7 max-[371px]:h-7 max-[371px]:w-6"
            src="/images/logos/argo.svg"
            width="36"
            height="40"
            alt=""
          >
          <span>Argo Workflows</span>
        </NuxtLink>
        <NuxtLink
          class="inline-flex items-center gap-2 text-xs font-medium tracking-tight hover:text-accent min-[371px]:text-sm md:gap-2.5 md:text-lg"
          to="https://goose-docs.ai/"
          target="_blank"
          aria-label="goose"
        >
          <img
            class="h-8.5 w-30 shrink-0 object-contain max-md:h-7.5 max-md:w-24 max-[371px]:h-6 max-[371px]:w-20 dark:invert"
            src="/images/logos/goose.png"
            width="120"
            height="34"
            alt="goose"
          >
        </NuxtLink>
      </div>
      <p id="built-on-label" class="m-0 text-center text-sm text-muted-foreground">
        Built on foundation governed technologies.
      </p>
    </div>
  </section>
</template>
