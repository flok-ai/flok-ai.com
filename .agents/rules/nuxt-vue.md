# Nuxt and Vue conventions

## Components and state

- Use PascalCase filenames and kebab-case prop attributes. Use typed `<script setup lang="ts">` for new Vue components and keep the repository's ESLint style.
- A section owns its markup, local state, and lifecycle. Put section-specific helpers beside the section when they are easier to test or read separately. Put shared helpers in `app/utils/` once they have shared callers.
- Use `app/components/` for auto-discovered Vue components. A feature with a Vue section and private modules can live together under `app/features/` and be imported explicitly.
- Use props and events at component boundaries. Use `defineModel()` when the parent and child share a genuine two-way binding. Keep route state and metadata with the page.
- When moving or renaming a component, search for both its file path and its Nuxt auto-imported name. Update usages, agent skill examples, and links in the design and animation briefs that describe the current implementation.

## Nuxt Content

- Define editorial data shapes in `content.config.ts`. Query them with `useAsyncData` and `queryCollection` at the level that owns the data. Use a distinct key for each independent query.
- A section can fetch content used only by that section. A reusable leaf renders the data passed to it. When a record supplies both page metadata and section copy, query it once at page level.
- Keep visible content and accessible markup in the prerendered HTML. Use template refs and mount hooks for browser-only work. Release observers, listeners, and scheduled work on unmount.

## Tailwind and shared UI

- Use built-in Tailwind utilities and the default spacing scale for ordinary widths, margins, padding, and gaps. Start with `page-shell` for section width, `w-full` and a scale-based `max-w-*` for nested content, and Tailwind's standard breakpoints. Reserve arbitrary pixel sizes for geometry with a concrete rendering requirement, such as a readable diagram or pixel-aligned drawing.
  - For a content block capped at roughly 600px, use `w-full max-w-xl` (36rem) in place of `max-w-[599px]`. Pick the preset that fits the layout.
  - For a layout change on narrow screens, use `max-sm:grid-cols-1` (below 40rem) in place of `max-[599px]:grid-cols-1` when the standard breakpoint fits. Keep an exact breakpoint only if the content needs it, and record what fails at the nearest preset.
- Use existing theme roles such as `bg-background`, `text-muted-foreground`, and `border-border` so UI colors follow the system theme. Keep brand and simulation colors in the existing palette. Keep eyebrow copy in normal case in the content and apply `uppercase` in the template.
- Reuse the shared shadcn-vue [button](../../app/components/ui/UiButton.vue) and [card](../../app/components/ui/UiCard.vue) before adding local styles. The [Platform Features section](../../app/components/homepage/PlatformFeaturesSection.vue) shows the pattern with `page-shell`, `gap-6 md:gap-8`, `UiCard` with `p-6`, and `UiButton` with `variant="outline"` and `size="action"`.

## ESLint exceptions

- Remove a legacy controller’s file-level exemption when refactoring it. For intentional animation code that needs an exception, name the specific ESLint rule in an inline directive and explain the reason beside the affected code.

Adapted from Tally Split's [Nuxt and Vue guidance](https://github.com/julie-ng/tally-split-ai/tree/main/.claude/rules).
