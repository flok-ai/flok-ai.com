# Flok website

The landing page for [Flok](https://github.com/flok-ai/flok), an open-source software factory. It uses Nuxt 4 and Nuxt Content to generate a static site for [flok-ai.github.io](https://flok-ai.github.io/).

## Local development

Use Node 24 LTS and npm. Nuxt Content uses Node’s built-in SQLite connector, with `better-sqlite3` available as a development fallback.

```sh
npm ci
npm run dev
```

To preview the production build locally:

```sh
npm run build
npm run preview
```

The build produces `.output/public/`. The standalone `flok-preview.html`, when available, is a historical design reference.

## Where to make changes

| Path | Purpose |
| --- | --- |
| [content/pages/](./content/pages/) | Markdown pages served at their file paths, so `privacy.md` appears at `/privacy` |
| [content/index.md](./content/index.md) | Hero and Factory Field copy, hero link, and page metadata |
| [content/homepage/principles.md](./content/homepage/principles.md) | Principles heading, introduction, and cards |
| [content/homepage/workflow.yml](./content/homepage/workflow.yml) | Workflow stage labels, descriptions, example artifacts, and status messages |
| [content/homepage/features.yml](./content/homepage/features.yml) | Platform feature cards and requirements link |
| [content/homepage/architecture.yml](./content/homepage/architecture.yml) | Architecture overview and workflow sequence |
| [content.config.ts](./content.config.ts) | Nuxt Content collection schemas |
| [app/components/homepage/](./app/components/homepage/) | Auto-imported homepage sections |
| [app/app.vue](./app/app.vue) | Shared site shell |
| [app/pages/index.vue](./app/pages/index.vue) | Homepage sections and content queries |
| [app/features/](./app/features/) | Factory Field, Isolation, Just-in-time Access, and SDLC workflow animation code |
| [app/assets/tailwind.css](./app/assets/tailwind.css) | Tailwind theme, base styles, and shared utilities |
| [public/images/](./public/images/) | Artwork, logos, and attribution |
| [docs/animation-prompts/](./docs/animation-prompts/) | Reusable animation briefs and original arcade prompts |

[app/pages/index.vue](./app/pages/index.vue) defines which homepage sections ship. Just-in-time access follows Architecture. Principles, the [isolation illustration](./app/components/homepage/IsolationSection.vue), and the [interactive SDLC workflow](./app/components/homepage/WorkflowSection.vue) remain available for future use. The [workflow board](./app/components/homepage/WorkflowBoard.vue) owns stage order, playback, and the explicit human Review checkpoint. Editorial routes and the broader julie.io migration are deferred.

[DESIGN.md](./DESIGN.md) documents the visual system and motion patterns. The animation briefs link to the current source for each scene. [VERIFICATION.md](./VERIFICATION.md) contains the browser review checklist and historical test results.

Before publishing the legal pages, confirm the contact details, the applicable legal bases, and the hosting and analytics retention disclosures against the live Vercel setup.

## Blog

Add Markdown posts in `content/blog/`. Set `title`, `description`, an ISO date (`YYYY-MM-DD`), and a `category` of `updates` or `articles` in the frontmatter. Start body sections with H2 and use H3 for subsections. Markdown headings generate the article’s table of contents.

## Quality checks

```sh
npm run lint
npm run check:workflow
npm run check:isolation
npm run check:factory-field
npm run build
```

[CI](./.github/workflows/ci.yml) runs these checks with Node 24 on every push and on pull requests targeting `main`. ESLint requires statement semicolons. With Qlty installed, run `qlty check --all` for workflow validation and `qlty smells --all` for maintainability findings.

## Deployment

Nuxt deployment is pending. CI validates the static build. A future release can publish `.output/public/` at the site root after deployment is explicitly authorized. Asset URLs assume the site is hosted at `/`. If the hosting path changes, review the asset URLs and Nuxt base URL together.

## License

Website copy and documentation are licensed under [CC BY-SA 4.0](./LICENSE).
Website source code, scripts, and supporting configuration are licensed under
[AGPL-3.0-only](./LICENSES/AGPL-3.0-only.txt). See [REUSE.toml](./REUSE.toml) for
file-level coverage, [NOTICE](./NOTICE) for attribution, and
[CITATION.cff](./CITATION.cff) for citation metadata.
