# Flok landing page prototype

For the IDE implementation and repository setup, start with [IDE_START_HERE.md](IDE_START_HERE.md) and [HANDOFF.md](HANDOFF.md). They describe the current design; historical notes are archived separately.

A first visual direction for Flok: very light lavender-grey, teal, orange, pixel geese, an interactive SDLC diagram, and a scroll-animated isolation illustration. This is a local design prototype, not a deployed site or a finished content migration.

## Nuxt development

Use Node 24 LTS. Nuxt Content uses Node’s built-in SQLite connector.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the site in `.output/public/`, then `npm run preview` to serve that output. The original `flok-preview.html`, if supplied with the prototype, is the frozen design reference.

## Source files

- `app/app.vue`: landing-page layout, content queries, and animation lifecycle hooks.
- `app/assets/main.css`: design tokens, desktop/mobile layouts, and motion.
- `app/utils/workflow.mjs`: animation, visibility handling, manual stage navigation, review gate, and cleanup.
- `public/images/flock.png`: supplied pixel goose artwork.
- `nuxt.config.ts`: static generation and Nuxt Content module declaration.
- `content/index.md` and `content/homepage/principles.md` supply the Hero and Principles components. Their schemas are in `content.config.ts`.
- `HANDOFF.md`: integration notes, scope, and validation limits.

Run `npm run check:workflow` and `npm run check:isolation` for the controller checks. See `VERIFICATION.md` for the prototype verification history.

## Quality checks

Run `npm run lint` for the Nuxt ESLint rules. `eslint-suppressions.json` records existing prototype formatting findings. As those findings are fixed, run `npm run lint -- --prune-suppressions` to remove stale entries.

The CI workflow runs ESLint, both controller checks, and static generation. With Qlty installed, run `qlty check --all` to validate GitHub Actions workflows and `qlty smells --all` to inspect maintainability findings.

## License

Website copy and documentation are licensed under [CC BY-SA 4.0](./LICENSE).
Website source code, scripts, and supporting configuration are licensed under
[AGPL-3.0-only](./LICENSES/AGPL-3.0-only.txt). See [REUSE.toml](./REUSE.toml) for
file-level coverage, [NOTICE](./NOTICE) for attribution, and
[CITATION.cff](./CITATION.cff) for citation metadata.
