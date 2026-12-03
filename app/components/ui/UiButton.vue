<script setup lang="ts">
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { Primitive, type PrimitiveProps } from 'reka-ui';
import { twMerge } from 'tailwind-merge';
import type { HTMLAttributes } from 'vue';

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-solid border-transparent text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-accent hover:text-primary-foreground',
        arcade: 'rounded-none border-0 bg-transparent text-[#d5d0e4] transition-none hover:text-[#c7adff] disabled:pointer-events-auto disabled:cursor-default disabled:opacity-40',
        outline: 'border-button-outline bg-background text-foreground hover:border-accent hover:text-accent',
      },
      size: {
        default: 'h-9 px-4',
        action: 'min-h-11 max-w-full gap-3 whitespace-normal rounded-none px-4 py-2 text-left font-semibold',
        arcade: 'px-0 py-2 font-mono text-[10px] leading-[normal] font-normal max-[761px]:text-[9px]',
        hero: 'h-[52px] w-[min(100%,13rem)] justify-between gap-3 rounded-none px-5 text-[13px] font-semibold max-[760px]:w-[min(100%,10rem)] max-[760px]:px-4 max-[760px]:text-xs',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

type ButtonVariants = VariantProps<typeof buttonVariants>;

interface Props extends PrimitiveProps {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  as: 'button',
});
</script>

<template>
  <Primitive
    data-slot="button"
    :data-variant="variant"
    :data-size="size"
    :as="as"
    :as-child="asChild"
    :class="twMerge(clsx(buttonVariants({ variant, size }), props.class))"
  >
    <slot />
  </Primitive>
</template>
