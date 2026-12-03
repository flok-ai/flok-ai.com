<template>
  <header class="page-shell flex h-[110px] items-center justify-between border-0 border-b border-solid border-border max-[761px]:h-[85px]">
    <a
      class="inline-flex items-center gap-[11px] text-[48px] leading-none font-extrabold tracking-[-3.5px] max-[761px]:text-[39px] max-[761px]:tracking-[-2.7px]"
      href="#"
      aria-label="Flok home"
    >
      <svg class="size-[37px] text-accent max-[761px]:size-[30px]" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M18 3h8v4h3v9h-7v5h-3v3H6v-3H3v-9h4v2h7v-2h3V7h1z" fill="currentColor" />
        <path d="M26 9h6v5h-6z" fill="#e86c36" />
        <path d="M23 7h3v3h-3z" fill="#f4f3f8" />
        <path d="M8 25h4v2h3v2H8zm8 0h4v2h3v2h-7z" fill="#e86c36" />
      </svg><span>flok<span class="text-focus">.</span></span>
    </a>
    <nav class="flex items-center gap-[34px] text-[14px] font-medium max-[761px]:gap-5 max-[761px]:text-[12px] max-[371px]:gap-3" aria-label="Main navigation">
      <a class="hover:text-accent max-[761px]:hidden" href="#workflow-sequence">The workflow</a>
      <a class="hover:text-accent" href="#principles">The thinking</a>
      <a class="border-0 hover:text-accent min-[761px]:border-l min-[761px]:border-solid min-[761px]:border-border min-[761px]:pl-8" href="https://github.com/flok-ai">GitHub <span class="ml-[9px]" aria-hidden="true">↗</span></a>
    </nav>
  </header>
</template>
