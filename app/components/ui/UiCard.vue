<script setup lang="ts">
import { clsx } from 'clsx';
import { Primitive, type PrimitiveProps } from 'reka-ui';
import { twMerge } from 'tailwind-merge';
import type { HTMLAttributes } from 'vue';

interface Props extends PrimitiveProps {
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  as: 'div',
});
</script>

<template>
  <Primitive
    data-slot="card"
    :as="as"
    :as-child="asChild"
    :class="twMerge(clsx('border border-solid border-border bg-card text-card-foreground', props.class))"
  >
    <slot />
  </Primitive>
</template>
