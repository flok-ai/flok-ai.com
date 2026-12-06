<template>
  <footer class="page-shell flex min-h-35 items-center gap-x-8 gap-y-3 max-md:min-h-32 max-md:flex-wrap max-md:gap-x-3 max-md:py-7">
    <a class="inline-flex items-center text-2xl leading-none font-bold tracking-tighter" href="#top">flok<span class="text-brand-orange">.</span></a>
    <p class="text-2xs text-muted-foreground">
      Copyright 2026, <a
        class="hover:text-accent"
        href="https://julie.io"
        target="_blank"
        rel="noopener noreferrer"
      >Julie Ng</a>
    </p>
    <nav class="ml-auto flex flex-wrap justify-end gap-4 text-2xs text-muted-foreground" aria-label="Legal">
      <NuxtLink class="underline underline-offset-4" to="/impressum">
        Impressum
      </NuxtLink>
      <NuxtLink class="underline underline-offset-4" to="/privacy">
        Privacy
      </NuxtLink>
    </nav>
  </footer>
</template>
