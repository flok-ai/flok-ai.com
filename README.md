# Flok landing page prototype

For the IDE implementation and repository setup, start with [IDE_START_HERE.md](IDE_START_HERE.md) and [HANDOFF.md](HANDOFF.md). They describe the current design; historical notes are archived separately.

A first visual direction for Flok: very light lavender-grey, teal, orange, pixel geese, an interactive SDLC diagram, and a scroll-animated isolation illustration. This is a local design prototype, not a deployed site or a finished content migration.

## Open the preview

Open `flok-preview.html` directly in your browser. It is self-contained, works offline, and uses the same template, CSS, and animation code as the Nuxt source.

To regenerate after edits:

```sh
npm run preview:build
```

If your environment permits localhost servers:

```sh
npm run preview:local
```

Then open http://127.0.0.1:4173. The server serves `preview-dist/`, not the source directory.

## Nuxt development

Requires a supported Node LTS version compatible with the selected Nuxt version. In a network-enabled dev container:

```sh
npm install
npm run dev
npm run build
```

`build` runs `nuxt generate`; GitHub Pages should receive `.output/public/`. Dependency version ranges are starting points, not a verified lockfile. The IDE agent should resolve compatible versions, retain the resulting lockfile, and use `npm ci` in CI.

## Source files

- `app/app.vue`: static semantic page template and Vue lifecycle hooks.
- `app/assets/main.css`: design tokens, desktop/mobile layouts, and motion.
- `app/utils/workflow.mjs`: animation, visibility handling, manual stage navigation, review gate, and cleanup.
- `public/images/flock.png`: supplied pixel goose artwork.
- `nuxt.config.ts`: static generation and Nuxt Content module declaration.
- `scripts/build-preview.mjs`: generates both previews from the source files; no separate design implementation.
- `HANDOFF.md`: integration notes, scope, and validation limits.

Nuxt Content is declared for the intended editorial direction; no articles, collections, or article routes have been migrated yet.

## Current verification

The dependency-free preview was generated successfully and JavaScript syntax checked. Workflow behavior and HTML structure have automated checks. See `VERIFICATION.md` for the exact result.

Nuxt installation and generation could not run: the task environment cannot resolve the package registry. The localhost preview server is now available at http://127.0.0.1:4173. The page was inspected in a browser at 1440px, 390px, and 320px: goose assets loaded, the document had no horizontal overflow, token text stayed inside its cards, scroll positions changed the goose transforms, and no console messages were recorded. Reduced motion and cleanup were checked at controller level. Nuxt hydration and the generated production build still need verification. Browser access to `file:` URLs remains unsupported; use localhost or open the standalone file yourself.
