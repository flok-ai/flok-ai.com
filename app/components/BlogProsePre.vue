<script setup lang="ts">
const props = defineProps<{
  code?: string
  language?: string
  filename?: string
  highlights?: number[]
  meta?: string
}>();

const statusColors: Record<string, string> = {
  'Succeeded': 'text-emerald-300',
  'True': 'text-emerald-300',
  '✔': 'text-emerald-300',
  'False': 'text-amber-300',
};

const terminalParts = computed(() => (props.code ?? '').split(/(\b(?:Succeeded|True|False)\b|✔)/u));
</script>

<template>
  <pre
    class="my-6 overflow-x-auto rounded-md bg-slate-800! p-4 text-xs/relaxed text-slate-300! [&_code]:font-mono"
  ><code v-if="filename === 'Argo workflow output'"><template v-for="(part, index) in terminalParts" :key="index"><span v-if="statusColors[part]" :class="statusColors[part]">{{ part }}</span><template v-else>{{ part }}</template></template></code><slot v-else /></pre>
</template>
