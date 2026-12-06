<template>
  <div
    class="my-6 overflow-x-auto rounded-md border border-solid border-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    role="region"
    aria-label="Article table"
    tabindex="0"
  >
    <table class="w-full border-collapse text-sm [&_td]:px-4 [&_td]:py-3 [&_td]:align-top [&_th]:bg-slate-50 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:font-semibold [&_th]:text-factory [&_tbody_tr]:border-0 [&_tbody_tr]:border-t [&_tbody_tr]:border-solid [&_tbody_tr]:border-slate-200 [&_td+td]:border-0 [&_td+td]:border-l [&_td+td]:border-solid [&_td+td]:border-slate-200 [&_th+th]:border-0 [&_th+th]:border-l [&_th+th]:border-solid [&_th+th]:border-slate-200">
      <slot />
    </table>
  </div>
</template>
