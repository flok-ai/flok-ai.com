<template>
  <footer class="page-shell flex min-h-35 items-center gap-8 max-md:min-h-32 max-md:flex-wrap max-md:gap-4 max-md:py-7">
    <a class="inline-flex items-center text-3xl leading-none font-bold tracking-tighter max-md:text-4xl" href="#top">flok<span class="text-brand-orange">.</span></a>
    <p class="text-2xs text-muted-foreground">
      A work in progress by <a class="underline underline-offset-4" href="https://julie.io">Julie Ng</a>.
    </p>
    <nav class="flex flex-wrap gap-4 text-2xs text-muted-foreground" aria-label="Legal">
      <NuxtLink class="underline underline-offset-4" to="/impressum">
        Impressum
      </NuxtLink>
      <NuxtLink class="underline underline-offset-4" to="/privacy">
        Privacy
      </NuxtLink>
    </nav>
    <span class="ml-auto font-mono text-3xs tracking-widest text-muted-foreground max-md:m-0 max-md:w-full">HUMAN DIRECTION. ROOM TO FLY.</span>
  </footer>
</template>
