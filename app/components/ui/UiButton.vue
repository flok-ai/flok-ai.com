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
        default: 'bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground',
        arcade: 'rounded-none border-0 bg-transparent text-violet-100 transition-none hover:text-violet-300 disabled:pointer-events-auto disabled:cursor-default disabled:opacity-40',
        highlight: 'bg-accent text-accent-foreground hover:brightness-90 dark:hover:brightness-110',
        outline: 'border-foreground bg-background text-foreground hover:border-accent hover:text-accent',
      },
      size: {
        default: 'h-9 px-4',
        action: 'min-h-11 max-w-full gap-3 whitespace-normal rounded-none px-4 py-2 text-left font-semibold',
        arcade: 'px-0 py-2 font-mono text-xs leading-normal font-normal',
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
