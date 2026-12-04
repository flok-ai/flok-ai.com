<script setup lang="ts">
import { DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogRoot, DialogTitle, DialogTrigger } from 'reka-ui';

defineProps<{
  label: string
  title: string
  description: string
  fitOnDesktop?: boolean
}>();
</script>

<template>
  <DialogRoot>
    <DialogTrigger as-child>
      <UiButton type="button" variant="outline" size="action">
        {{ label }}
      </UiButton>
    </DialogTrigger>

    <DialogPortal>
      <DialogOverlay
        data-slot="dialog-overlay"
        class="fixed inset-0 z-50 bg-black/60"
      />
      <DialogContent
        data-slot="dialog-content"
        aria-modal="true"
        :class="{ 'sm:h-[min(45rem,calc(100dvh_-_--spacing(8)))]': fitOnDesktop }"
        class="fixed inset-x-4 top-1/2 z-50 mx-auto flex max-h-[calc(100dvh_-_--spacing(8))] max-w-5xl -translate-y-1/2 flex-col gap-4 border border-solid border-foreground bg-background p-4 text-foreground shadow-lg sm:p-6"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <DialogTitle class="m-0 text-lg font-semibold tracking-normal">
              {{ title }}
            </DialogTitle>
            <DialogDescription class="mt-2 mb-0 text-sm leading-relaxed text-muted-foreground">
              {{ description }}
            </DialogDescription>
          </div>
          <DialogClose as-child>
            <UiButton type="button" variant="outline" size="action">
              Close
            </UiButton>
          </DialogClose>
        </div>

        <div
          class="min-h-0 overflow-auto border border-solid border-border bg-white p-3"
          :class="{ 'sm:flex-1 sm:overflow-hidden': fitOnDesktop }"
          tabindex="0"
          role="region"
          :aria-label="title"
        >
          <slot />
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
