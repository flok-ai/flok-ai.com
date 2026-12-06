---
version: alpha
name: Flok
description: The visual and interaction design of the Flok software factory website.
---

# Flok design system

## Overview

Flok is a public site about an open-source software factory. Explain how people decide what to build and how agents carry out bounded steps. Give readers enough information to follow the workflow, understand its boundaries, and find the architecture.

Keep the editorial page calm and readable. Put the 1980s arcade character in the pixel goose, the machinery, and the timing of the demos. The Factory Field shows many issues moving through isolated sandboxes. Just-in-time access follows one agent at a time through the token broker and permission doors. The high-level architecture diagram uses conventional technical linework.

| Context | Decision and reason |
| --- | --- |
| Palette review, 4 December 2026 | The page follows the system theme. Light mode keeps the reading sections off-white, while dark mode carries the factory navy through the page. Both demos keep the same navy backdrop. The architecture diagram uses role tints to connect it visually with the animations. |
| Typography review, 6 December 2026 | Use Space Grotesk for site text and pair it with Space Mono in the homepage diagrams to bring their lettering into the Flok visual system. |
| Factory Field review | Enclosures communicate isolation and help readers follow work in progress. Their size varies for visual rhythm. |
| Arcade review | One lane, a compact conveyor, and three doors make the authorization story easier to follow. Held poses make individual events readable and reduce redraws. |

See [the animation briefs](./docs/animation-prompts/) for scene-specific implementation details and [VERIFICATION.md](./VERIFICATION.md#before-review) for browser checks.

## Colors

```yaml
colors:
  primary: "#006d62"
  factory: "#191d29"
  factory-divider: "#2b303e"
  brand-orange: "#ec713f"
  light:
    surface: "oklch(98.4% 0.003 247.858)"
    on-surface: "{colors.factory}"
    card: "#ffffff"
    muted: "oklch(44.6% 0.043 257.281)"
    accent: "{colors.primary}"
    on-accent: "{colors.light.card}"
  dark:
    surface: "{colors.factory}"
    on-surface: "{colors.light.surface}"
    card: "oklch(27.9% 0.041 260.031)"
    muted: "oklch(86.9% 0.022 252.894)"
    accent: "{colors.role.coder}"
    on-accent: "{colors.factory}"
  role:
    planner: "#bd9af5"
    coder: "#57d9c6"
    reviewer: "#ef9dcd"
  arcade:
    identity-coin: "#ffd273"
    identity-letter: "#66421c"
    key-legend: "oklch(82.8% 0.111 230.318)"
    legend-text: "oklch(70.4% 0.04 256.788)"
    granted: "#6eddac"
    denied: "#ed8b99"
```

- **Light mode.** Cool off-white is the reading surface. Navy is the ink and dark teal is the accent. Use white cards and slate borders and secondary text.
- **Dark mode.** The header starts in slate and the hero fades into factory navy. Slate cards stand apart from the navy page. Bright coder teal is the accent. Follow the system preference across the page, including embedded diagrams.
- **Factory colors.** Preserve the fixed demo palettes through theme changes. Use role colors for goose bodies, occupied enclosures, and keys carried by agents. Use gold for the Kubernetes coin and blue for the generic GitHub key in the legend. Pair grant and denial colors with a symbol or narration.
- **Brand details.** The wordmark dot stays orange. Reuse the [shared goose silhouette](./app/utils/goose-sprite.mjs) in the header, favicon, and demos. In the header, use the theme accent for the body and belly. Give the bright teal [favicon](./public/favicon.svg) padding inside its navy tile. When changing the silhouette, check the header and favicon together at their displayed sizes.
- **Illustrations and assets.** In the architecture diagram, distinguish agent roles with appropriate tints and keep vendor logo colors. Record the source and license of imported artwork alongside the asset. See [NOTICE](./NOTICE) for asset provenance.

Use the Tailwind theme and standard slate utilities for ordinary UI. The runtime theme is in `@app/assets/tailwind.css`.

## Typography

```yaml
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 72px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.05em
  section-title:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.05em
  mobile-section-title:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.05em
  body:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: 600
  eyebrow:
    fontFamily: Space Mono
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.1em
  mobile-eyebrow:
    fontFamily: Space Mono
    fontSize: 9px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.1em
  technical-label:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: 400
```

Use Space Grotesk for headlines, body copy, calls to action, and the wordmark. Load upright weights 400–700 through Nuxt Fonts and use 700 for the wordmark. The sans-serif stack falls back through Helvetica Neue, Helvetica, and Arial. Use Space Mono for eyebrows, permissions, the token legend, and playback labels. The monospace stack falls back through Consolas and Liberation Mono.

Use Space Grotesk for explanatory text and Space Mono at 400 and 700 for technical labels in the hero and architecture diagrams. Nuxt Fonts serves both families from the site’s own origin. The full-size architecture SVG uses its system font fallbacks when opened on its own.

The hero display size is fluid around the display reference size. Pair it with a tight line height and accent on the second line. Use the shared section title for subsequent headings. Set eyebrows in ordinary text case in the source and apply uppercase in CSS.

## Layout

```yaml
spacing:
  unit: 4px
  layout:
    shell-max: 1248px
    desktop-gutter: 56px
    laptop-gutter: 32px
    mobile-gutter: 20px
    compact-gutter: 14px
    section-gap: 56px
    wide-section-gap: 80px
  demo:
    factory-min: 1050px
    arcade-min: 768px
    arcade-controls-top: 24px
  card-padding: 24px
```

- Use `page-shell` to align headings, copy, art, and controls. Let the Factory Field and arcade navy surfaces span the viewport. Keep their art within the page container.
- Prefer the Tailwind spacing scale and shared utilities. Keep custom dimensions for pixel geometry, readable diagrams, or a layout breakpoint with a concrete need.
- Keep introductions short. Place the arcade rationale beside the description from the medium breakpoint and stack it below on mobile.
- Preserve the minimum readable width of each demo and give its drawing area a local horizontal scrollbar on narrow screens. Keep the legend and playback controls in the page layout so they remain within reach.
- Place the shared thin divider between the animation and controls. The arcade divider sits at the canvas edge with breathing room below it.

## Elevation & Depth

Use surface tones, thin borders, and whitespace to separate content. Feature cards are flat. Reserve shadows for overlays such as diagram dialogs. Keep sandbox frames and arcade machinery subdued so the moving geese, documents, and token states draw the eye.

## Shapes

```yaml
rounded:
  square: 0px
  button-default: 6px
  diagram-node: 4px
```

Use square corners for feature cards, homepage action buttons, and the arcade props. Draw the goose with crisp pixel edges, a small head, a slender upright neck, a pale underside, and orange beak and feet. Reuse the silhouette in `@app/utils/goose-sprite.mjs`.

The Factory Field uses shallow enclosure outlines with a consistent 1.5 px non-scaling stroke. Empty boxes use dark slate. Occupied boxes use the role color at half opacity. The arcade uses open rectangular permission doors and a flat, unlabeled entrance housing with a short belt tucked into it. Align the entrance, broker, and doors to an implied floor.

## Motion & Micro-interaction

```yaml
motion:
  factory-tick:
    duration: 250ms
  factory-message:
    duration: 1500ms
  factory-document-transfer:
    duration: 1200ms
  factory-blink:
    duration: 750ms
  arcade-travel-pose:
    duration: 250ms
  arcade-standard-hold:
    duration: 1100ms
```

- **Motion is stepped.** Hold working poses, snap between positions, and allow time to read changes. In the Factory Field the simulation runs in 250 ms increments and working poses typically hold for about a second. Shorter discrete poses carry document handoffs and exit blinks. In the arcade, move in 250 ms hops and hold arrivals, verification, key issuance, and permission results for longer.
- **Playback is scoped to the visible demo.** Use the simulation or pose scheduler to drive drawing. Suspend updates offscreen and in hidden tabs, and resume where the visitor left off. Avoid a continuously running display-rate render loop.
- **Manual playback is available.** Center the playback controls under the scene. Honor reduced motion with manual stills via **Next beat** or **Next scene**. Provide **Replay**, visible keyboard focus, and text or accessible announcements for key changes. Factory sandboxes support hover, focus, and tap inspection.

## Voice & Content Strategy

Write plainly, precisely, and with a little playfulness. Use the geese to show the system and use the copy to explain why it matters. Lead with concrete benefits such as limiting what a task can affect and giving review a fresh sandbox. Use sentence case for new headings and action labels, with branded names and literal permission strings retaining their spelling.

Review headings, diagram labels, and calls to action together with the adjacent section. Use consistent terms across them. The hero introduces moving the whole workflow into the factory, so the diagram labels describe the work the developer and agents do. Let the copy explain the benefit the illustration leaves implicit.

Use **Factory Field**, **sandbox**, and **token broker**. Call the yellow K coin the **Kubernetes identity token** and the key the **GitHub access token**. The broker verifies the identity with Kubernetes and requests a separate GitHub token scoped to the repository and role. The goose keeps the coin. Describe isolation and authorization as distinct controls.

Describe the demos as illustrations. Keep planned features, including automated review in the architecture, visibly identified as planned. In the Factory Field, **Approved** means a reviewed pull request is ready for human review. Keep unsupported performance claims out of the copy.

## Components

```yaml
components:
  page-light:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
  page-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.on-surface}"
  card-light:
    backgroundColor: "{colors.light.card}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.square}"
    padding: "{spacing.card-padding}"
  card-dark:
    backgroundColor: "{colors.dark.card}"
    textColor: "{colors.dark.on-surface}"
    rounded: "{rounded.square}"
    padding: "{spacing.card-padding}"
  secondary-copy-light:
    textColor: "{colors.light.muted}"
    typography: "{typography.body}"
  secondary-copy-dark:
    textColor: "{colors.dark.muted}"
    typography: "{typography.body}"
  action-highlight-light:
    backgroundColor: "{colors.light.accent}"
    textColor: "{colors.light.on-accent}"
    typography: "{typography.button}"
    rounded: "{rounded.square}"
  action-highlight-dark:
    backgroundColor: "{colors.dark.accent}"
    textColor: "{colors.dark.on-accent}"
    typography: "{typography.button}"
    rounded: "{rounded.square}"
  demo-control-divider:
    backgroundColor: "{colors.factory-divider}"
    height: 1px
  wordmark-dot:
    textColor: "{colors.brand-orange}"
  planner-goose:
    backgroundColor: "{colors.role.planner}"
  coder-goose:
    backgroundColor: "{colors.role.coder}"
  reviewer-goose:
    backgroundColor: "{colors.role.reviewer}"
  identity-coin:
    backgroundColor: "{colors.arcade.identity-coin}"
    textColor: "{colors.arcade.identity-letter}"
  github-legend-key:
    backgroundColor: "{colors.arcade.key-legend}"
  token-legend:
    textColor: "{colors.arcade.legend-text}"
    typography: "{typography.technical-label}"
  permission-granted:
    textColor: "{colors.arcade.granted}"
  permission-denied:
    textColor: "{colors.arcade.denied}"
```

- **Buttons and cards.** Reuse the existing shadcn-vue components. Use the filled highlight action for the main call to action, the outlined variant for supporting links, and quiet monospace buttons for playback. Use the standard card for feature content. See `@app/components/ui/UiButton.vue` and `@app/components/ui/UiCard.vue`.
- **Factory Field.** Show 37 enclosures on a 10 by 4 grid with three merged bays. A bay can host any role. Show planner to coder to reviewer handoffs, including revisions, as documents moving into reserved empty sandboxes. No permanent stage columns or visible issue labels across the field. Read `@app/components/homepage/FactoryFieldSection.vue` and `@app/features/factory-field/engine.mjs`.
- **Just-in-time access.** Keep one left-to-right sequence with a short conveyor, a chunky cabinet labeled **Token Broker**, and three subdued doors grouped on the right. Show planner and coder separately. Carry the identity coin through verification and show the access key appearing at the broker. Keep the `repo-a` and permission labels small and technical. Put the quiet two-row HTML legend above the scene on the left with GitHub first and Kubernetes second. Read `@app/components/homepage/JustInTimeAccessSection.vue`, `@app/features/arcade/scene-canvas.ts`, and `@app/features/arcade/timeline.ts`.
- **Architecture and broker diagrams.** Use flat technical illustrations with numbered steps, readable text, and ordinary linework. Keep the SVG full-size link and use the shared dialog for both broker diagrams. See `@public/images/diagrams/architecture.svg` and `@app/components/ui/UiDiagramDialog.vue`.
- **Platform Features.** Use square cards with a quiet monospace category, a clear title, and the **Challenge** and **Solution** labels. Space comes from the grid and padding. See `@app/components/homepage/PlatformFeaturesSection.vue`.

## Do's and Don'ts

- Reuse the existing palette, pixel silhouette, and component variants. Keep role colors consistent between the animations and diagrams.
- Keep the arcade staging spare. Use an implied baseline, a compact entrance, and clear space before the permission doors. Leave out room walls, floor lines, and a persistent permissions matrix.
- Keep the two tokens distinct in the scene, legend, and narration. Avoid language or choreography that suggests the identity token is surrendered.
- Keep technical diagrams crisp at their intended size in both color schemes. Use the arcade style for the moving illustrations and small brand details.
- Check keyboard focus, readable contrast, reduced motion, narrow-screen scrolling, and playback controls before review. Compare a static layout first when the scene composition changes.
