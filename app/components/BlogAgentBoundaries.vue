<script setup lang="ts">
defineProps<{ caption?: string }>();

const panels = [
  {
    title: 'Soft guardrail',
    subtitle: 'A rule the agent may work around',
    boundary: 'settings.json',
    soft: true,
  },
  {
    title: 'Hard boundary',
    subtitle: 'A wall that blocks host file access',
    boundary: 'Container or VM',
    soft: false,
  },
];
</script>

<template>
  <figure class="grid max-w-150 gap-3 md:grid-cols-2">
    <svg
      v-for="panel in panels"
      :key="panel.title"
      viewBox="0 0 360 292"
      class="block h-auto w-full"
      role="img"
      :aria-label="panel.title"
    >
      <title>{{ panel.title }}</title>
      <desc>
        {{ panel.soft
          ? 'Arrows cross a dashed settings.json boundary from the agent to folders on the laptop.'
          : 'The arrow stops at the solid container or VM boundary, with the laptop folders outside.' }}
      </desc>
      <g :class="panel.soft ? 'text-amber-700' : 'text-accent'">
        <text
          x="180"
          y="24"
          text-anchor="middle"
          class="fill-current font-mono text-lg font-bold"
        >{{ panel.title }}</text>
        <text
          x="180"
          y="48"
          text-anchor="middle"
          class="fill-muted-foreground text-sm"
        >{{ panel.subtitle }}</text>
        <rect
          x="10"
          y="66"
          width="340"
          height="216"
          rx="4"
          class="fill-slate-50 stroke-slate-300"
        />
        <text
          x="180"
          y="91"
          text-anchor="middle"
          class="fill-muted-foreground font-mono text-sm"
        >Laptop</text>
        <rect
          x="28"
          y="110"
          width="193"
          height="150"
          rx="4"
          class="fill-white stroke-current"
          stroke-width="2"
          :stroke-dasharray="panel.soft ? '6 4' : undefined"
        />
        <text
          x="125"
          y="145"
          text-anchor="middle"
          class="fill-current font-mono text-sm"
        >{{ panel.boundary }}</text>
        <svg
          x="109"
          y="167"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M12 8V4H8" />
          <rect
            x="4"
            y="8"
            width="16"
            height="12"
            rx="2"
          />
          <path d="M2 14h2m16 0h2m-7-1v2m-6-2v2" />
        </svg>
        <text
          x="125"
          y="226"
          text-anchor="middle"
          class="fill-factory text-base"
        >Coding agent</text>
        <g v-for="(folder, index) in ['~/code', '~/.ssh']" :key="folder" :transform="`translate(0 ${index * 46})`">
          <rect
            x="258"
            y="145"
            width="72"
            height="32"
            rx="4"
            class="fill-white stroke-slate-300"
          />
          <text
            x="294"
            y="166"
            text-anchor="middle"
            class="fill-factory font-mono text-sm"
          >{{ folder }}</text>
        </g>
        <g
          v-if="panel.soft"
          class="stroke-current"
          fill="none"
          stroke-width="1.5"
        >
          <path d="M148 180 C190 180 215 161 248 161" />
          <path d="M148 188 C190 188 215 207 248 207" />
          <polygon points="246,157 254,161 246,165" class="fill-current" />
          <polygon points="246,203 254,207 246,211" class="fill-current" />
        </g>
        <g
          v-else
          class="stroke-current"
          fill="none"
          stroke-width="2"
        >
          <path d="M148 184h58" />
          <path d="m209 179 10 10m0-10-10 10" />
        </g>
      </g>
    </svg>
    <figcaption v-if="caption" class="md:col-span-2">
      {{ caption }}
    </figcaption>
  </figure>
</template>
