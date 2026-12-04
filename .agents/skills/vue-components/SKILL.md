---
name: vue-components
description: Add, extract, or reorder a Flok homepage section while preserving content ownership, navigation, and component-owned interactions.
---

# Vue sections on the Flok website

Read the [Nuxt and Vue conventions](../../rules/nuxt-vue.md) and the website design guidance in [AGENTS.md](../../../AGENTS.md).

1. Identify the section's editorial data, DOM, and client-side effects. Check who else consumes the data before relocating a query.
2. Preserve section anchors, accessible names, and existing interactions. Move browser setup and cleanup with the section. Use [IsolationSection.vue](../../../app/components/homepage/IsolationSection.vue) for the template-ref and mount pattern and [HeroSection.vue](../../../app/components/homepage/HeroSection.vue) for a props-driven section.
3. For a release layout change, start with the rendered sections in [app.vue](../../../app/app.vue). Update section numbering and links for anything moved or deferred.
4. Build the static site and inspect its HTML. Follow affected header, hero, and section links to confirm each fragment lands on a visible target. When changing a section with interactions, compare the before and after in a desktop and mobile browser. Exercise the specific inputs and lifecycle paths affected by the change.

Adapted from Tally Split's [Vue components skill](https://github.com/julie-ng/tally-split-ai/blob/main/.claude/skills/vue-components/SKILL.md).
