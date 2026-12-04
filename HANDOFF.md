# Flok website handoff

The website is a Nuxt 4 and Nuxt Content app in `flok-ai/flok-ai.com`. The current source is the working design and interaction reference. The standalone preview from the desktop prototype is an archival snapshot.

## Current implementation

- [README.md](./README.md) documents setup, checks, and licensing.
- [content/index.md](./content/index.md) and [content/homepage/principles.md](./content/homepage/principles.md) drive the Hero, Factory Field, and Principles components through typed schemas in [content.config.ts](./content.config.ts). The remaining sections are composed in [app/app.vue](./app/app.vue). Editorial routes and migration from julie.io are deferred.
- [JustInTimeAccessSection.vue](./app/components/homepage/JustInTimeAccessSection.vue) owns just-in-time access playback and controls. Its [timeline](./app/features/arcade/timeline.ts) and [Canvas renderer](./app/features/arcade/scene-canvas.ts) live in `app/features/arcade/`. [IsolationSection.vue](./app/components/homepage/IsolationSection.vue) owns the isolation illustration and its scroll animation lifecycle. [WorkflowSection.vue](./app/components/homepage/WorkflowSection.vue) queries the stage copy from [workflow.yml](./content/homepage/workflow.yml). [WorkflowBoard.vue](./app/components/homepage/WorkflowBoard.vue) owns stage order, the human Review checkpoint, and playback.
- The release homepage shows the Hero, Factory Field, Built on, Architecture, Platform Features, and project invitation. Just-in-time access follows Architecture. Principles, the isolation illustration, and the interactive workflow remain in the code for later use. The hero links to Architecture. The header links to Architecture and Platform Features.
- [scripts/](./scripts/) contains the workflow and isolation controller checks and the Factory Field simulation checks. Use Nuxt for local and static previews.
- [CI](./.github/workflows/ci.yml) installs from the npm lockfile, runs ESLint, both controller checks, and the Factory Field simulation checks, and generates the Nuxt site using Node 24. [VERIFICATION.md](./VERIFICATION.md) records the checks and historical browser results.

## Repository and hosting

Use the existing dev container’s separate agent identity for GitHub writes. Check the active GitHub account and Git author before committing or pushing, and use an allowed agent branch and a pull request to `main`.

The Nuxt build targets the site root at `https://flok-ai.github.io/` and emits `.output/public/`. Asset URLs assume `/`; audit them and Nuxt’s base URL if the hosting path changes. CI validates generation. Nuxt deployment requires a separate release decision.

## Preserve the visual decisions

- Follow the visitor’s system color preference. Light mode uses cool off-white (Tailwind slate-50), navy ink, and dark teal. Dark mode uses the factory navy, slate cards, and the coder goose’s bright teal. Keep the orange dot in the `flok.` wordmark.
- Hero: “Agents move. You steer.” In light mode the opening and closing invitation use light surfaces. In dark mode the header starts in slate and the hero fades into the Factory Field’s navy. The Factory Field uses its own navy and goose colors in both modes.
- “Built on” strip: Kubernetes, Argo Workflows and goose logos.
- Keep the original three-agent isolation illustration as WIP, in addition to the arcade scene. Planner purple, coder teal, proposed reviewer pink. Do not silently remove it.
- Keep the SDLC workflow, principles and existing links. This is a landing page, not a complete content migration.
- The arcade and Factory Field share the pixel goose silhouette: small head, long slender upright neck, compact trailing body, orange beak/feet, pale narrow underside. Prefer it for the arcade scene over the older duck-like sprite. The header shares the Factory Field goose silhouette and uses the site accent color. The hero uses the two-modes SVG. The raster isolation artwork is separate.

### Palette decision

| Date | Decision and reason |
| --- | --- |
| 4 December 2026 | Try the Factory Field palette across the homepage so the hero and animation feel connected. Use a cool off-white for reading sections and carry the three goose colors into the planner, coder, and reviewer pods in the architecture diagram. |
| 4 December 2026, following palette review | Try complete light and dark themes that follow the system setting. A light homepage gives the Factory Field a distinct backdrop, while a navy page carries the arcade feel through the dark theme. |

## Factory Field

Added on 4 December 2026 to show the software factory at work. The navy band spans the homepage between the hero and Built on. The grid and controls align to `page-shell`. Narrow viewports scroll inside the grid to keep the 37 sandboxes readable.

[FactoryFieldSection.vue](./app/components/homepage/FactoryFieldSection.vue) provides the markup and owns the animation lifecycle. The [engine](./app/features/factory-field/engine.mjs) advances in deterministic steps and the [SVG view](./app/features/factory-field/field-view.mjs) draws the current state.

- The first three geese are working by 1.5 seconds of playback. Up to six fictional issues progress independently through planning, coding, and review. Documents move in discrete steps to reserved empty sandboxes. Some reviews return to a coder for edits.
- Approved documents blink up and geese blink down. Approved means a reviewed pull request is ready for human review.
- Hover, focus, or tap a sandbox to inspect its issue. Pause, Next beat, and Replay control playback. The field pauses when offscreen or when the tab is hidden. With reduced motion, Next beat shows stills.

## Just-in-time access arcade

The full-width factory navy band contains a single left-to-right track from a compact conveyor entrance past the token broker and three GitHub permission doors. The art and controls align to `page-shell`. The lane scrolls on narrow screens so the permission labels stay readable.

- Run the planner and coder one at a time. Each goose arrives with its yellow Kubernetes identity coin. The broker verifies the role and issues a repo-a key, which appears separately. The goose keeps the coin.
- The planner reads code and recoils at the push door. The coder reads, pushes, and opens a pull request in repo-a. The two broker diagrams remain available below the scene.
- The canvas redraws on pose changes. Travel uses 250 ms steps and longer holds make the broker and door results readable. The scene pauses offscreen and in hidden tabs. Pause, Next scene, and Replay remain available. Reduced motion uses manual stills.

| Context | Decision and reason |
| --- | --- |
| Arcade layout review | Reuse the earlier cabinet and doors on one track and step the animation to make the token flow easier to follow and reduce redraws. |
| Entrance review | Use a short conveyor that extends into a compact, unlabeled housing so the goose has a visible starting point and the entrance fits before the broker. |

## Technical content and boundaries

The broker policy was checked against a local README during prototyping: planner contents:read/issues:read; coder contents:write/pull_requests:write/issues:read. Recheck the real github-broker implementation before changing claims. Reviewer is explicitly proposed, not implemented in the checked policy. Roles derive from verified Kubernetes ServiceAccounts, not the request body's claimed role. Tokens are repository-scoped and expiring; no exact lifetime is asserted. Workspace isolation is distinct from token authorization. This scene does not connect to GitHub or issue real credentials.

Asset provenance files are included. ATTRIBUTION.txt currently says “Bot avatar adapted from Microsoft Fluent Emoji under MIT License”; that alone does not establish licensing for every goose and logo in this folder. Preserve provenance and identify unresolved asset licensing rather than assigning a blanket license. Use the supplied artwork and keep its provenance with the assets.

## Verification before review

- Run `npm ci`, `npm run lint`, `npm run check:workflow`, `npm run check:isolation`, `npm run check:factory-field`, and `npm run build`. Verify the generated page and assets with `npm run preview`.
- Check changed layouts at desktop and mobile widths. Keep intentional horizontal scrolling inside the arcade map and verify labels, keyboard focus, and screen-reader status.
- For arcade changes, exercise conveyor entry, coin retention, key issuance, planner write denial, coder PR access, and completion. Verify Pause/Play, Next scene, Replay, end state, reduced motion, offscreen pause, hidden-tab pause, and cleanup when those paths change.
- Preserve explicit human approval at the SDLC Review stage. Rerun the workflow and isolation controller checks when their markup or controllers change.

The current validation status and the scope of earlier browser checks are recorded in [VERIFICATION.md](./VERIFICATION.md).
