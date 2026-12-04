<template>
  <section class="border-0 border-y border-solid border-border bg-[#ecebf2]" aria-labelledby="built-on-label">
    <div class="page-shell flex flex-col items-center gap-5 py-8 md:py-10">
      <div class="flex flex-wrap items-center justify-center gap-[60px] max-[761px]:gap-7 max-[371px]:gap-[18px]">
        <NuxtLink
          class="inline-flex items-center gap-2.5 text-[19px] font-medium tracking-[-0.4px] hover:text-accent max-[761px]:gap-[7px] max-[761px]:text-[15px] max-[371px]:text-[12px]"
          to="https://kubernetes.io/"
          target="_blank"
          aria-label="Kubernetes"
        >
          <img
            class="shrink-0 object-contain max-[761px]:h-8 max-[761px]:w-7 max-[371px]:h-7 max-[371px]:w-6"
            src="/images/logos/kubernetes.svg"
            width="34"
            height="34"
            alt=""
          >
          <span>Kubernetes</span>
        </NuxtLink>
        <NuxtLink
          class="inline-flex items-center gap-2.5 text-[19px] font-medium tracking-[-0.4px] hover:text-accent max-[761px]:gap-[7px] max-[761px]:text-[15px] max-[371px]:text-[12px]"
          to="https://argoproj.github.io/workflows/"
          target="_blank"
          aria-label="Argo Workflows"
        >
          <img
            class="shrink-0 object-contain max-[761px]:h-8 max-[761px]:w-7 max-[371px]:h-7 max-[371px]:w-6"
            src="/images/logos/argo.svg"
            width="36"
            height="40"
            alt=""
          >
          <span>Argo Workflows</span>
        </NuxtLink>
        <NuxtLink
          class="inline-flex items-center gap-2.5 text-[19px] font-medium tracking-[-0.4px] hover:text-accent max-[761px]:gap-[7px] max-[761px]:text-[15px] max-[371px]:text-[12px]"
          to="https://goose-docs.ai/"
          target="_blank"
          aria-label="goose"
        >
          <img
            class="h-[34px] w-[120px] shrink-0 object-contain max-[761px]:h-[30px] max-[761px]:w-[98px] max-[371px]:h-[25px] max-[371px]:w-20"
            src="/images/logos/goose.png"
            width="120"
            height="34"
            alt="goose"
          >
        </NuxtLink>
      </div>
      <p id="built-on-label" class="m-0 text-center text-[13px] text-muted-foreground">
        Built on foundation governed technologies.
      </p>
    </div>
  </section>
</template>
