# Flok website handoff

The website is a Nuxt 4 and Nuxt Content app in `flok-ai/flok-ai.com`. The current source is the working design and interaction reference. The standalone preview from the desktop prototype is an archival snapshot.

## Current implementation

- [README.md](./README.md) documents setup, checks, and licensing.
- [content/index.md](./content/index.md) and [content/homepage/principles.md](./content/homepage/principles.md) drive the Hero and Principles components through typed schemas in [content.config.ts](./content.config.ts). The remaining sections are composed in [app/app.vue](./app/app.vue). Editorial routes and migration from julie.io are deferred.
- [ArcadeSection.vue](./app/components/homepage/ArcadeSection.vue) owns the arcade playback and controls. Its [timeline](./app/features/arcade/timeline.ts) and [Canvas renderer](./app/features/arcade/room-canvas.ts) live in `app/features/arcade/`. [IsolationSection.vue](./app/components/homepage/IsolationSection.vue) owns the isolation illustration and its scroll animation lifecycle. [WorkflowSection.vue](./app/components/homepage/WorkflowSection.vue) queries the stage copy from [workflow.yml](./content/homepage/workflow.yml). [WorkflowBoard.vue](./app/components/homepage/WorkflowBoard.vue) owns stage order, the human Review checkpoint, and playback.
- The release homepage shows the Hero, Factory Field, Built on, Architecture, Platform Features, and project invitation. Principles, the Arcade credentials exchange, the isolation illustration, and the interactive workflow remain in the code for later use. The hero links to Architecture. The header links to Architecture and Platform Features.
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
- The accepted newer goose design is the native Canvas sprite in room-canvas.ts: small head, long slender upright neck, compact trailing body, orange beak/feet, pale narrow underside. Prefer it for the arcade scene over the older duck-like sprite. The header shares the Factory Field goose silhouette and uses the site accent color. The raster hero and isolation artwork are separate assets.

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

## Arcade scene: current accepted behavior

A dark navy (#191d29) 900×490 logical Canvas map has two connected rooms: Flok Platform and GitHub. Slate walls, pipes, door frames and cabinet recede behind bright purple planner and teal coder geese. The minimum displayed map width is 720px with horizontal scrolling on narrow screens; improve mobile deliberately only if needed, preserving readable labels.

The left room has wider ceiling pipes centered between each side of the cabinet and its adjacent wall. Both labels run vertically: Kubernetes left, GitHub right. A centered, slightly lowered cabinet reads “CREDENTIAL EXCHANGE”; it has a stepped cap, lights, bezel, slot and a few chunky details.

There is no top identity/demo bar, scope strip, visible narration or explanatory footer under the map. Only centered Play/Pause, Next scene and Replay controls remain. Screen-reader description and live narration remain available invisibly.

Timeline runs once for 48 seconds, not an infinite loop:

1. Planner starts empty-handed, waits for a gold K identity coin from the Kubernetes pipe, then inserts it in the exchange. Its display blinks purple and reads planner. A purple key drops from the other pipe and is collected. Do not give the goose a key or coin before collection.
2. Planner crosses the connector and may read repo-a. Its attempt to write code is rejected with a red response and backward recoil.
3. Teal coder enters separately after eight seconds, collects its own coin and key, and works while the planner finishes. Coder can read/write code and write pull requests in repo-a. Repo-b rejects its repo-a key.
4. Finished agents move down through the bottom connector opening. They stay fully visible until the entire sprite clears the exit boundary, then body, key and label fade together. Remove completed agents; do not respawn the finished planner at its starting point.
5. Planner intentionally returns at second 38 without a coin or key. It says “I'm a coder.” The machine replies “K8s says: planner.” Anchored speech lines point to their actual speakers. During rejection the display shows a red X and the lamps turn red. No new key is issued. It exits via the same bottom opening and fades after crossing.

Doors currently show repo-b contents:read; repo-a pull_requests:write; repo-a contents:read; repo-a contents:write. These are illustrative repository names. Keep an example beyond code permissions.

Feet remain static; motion can be jumpy. Travel and token drops use pixel steps. Starts only when visible, pauses offscreen/when the tab is hidden, respects reduced motion with manual stills, and cleans up requestAnimationFrame, observers and listeners. Next scene pauses playback. Preserve Replay and final Play again behavior.

## Technical content and boundaries

The broker policy was checked against a local README during prototyping: planner contents:read/issues:read; coder contents:write/pull_requests:write/issues:read. Recheck the real github-broker implementation before changing claims. Reviewer is explicitly proposed, not implemented in the checked policy. Roles derive from verified Kubernetes ServiceAccounts, not the request body's claimed role. Tokens are repository-scoped and expiring; no exact lifetime is asserted. Workspace isolation is distinct from token authorization. This scene does not connect to GitHub or issue real credentials.

Asset provenance files are included. ATTRIBUTION.txt currently says “Bot avatar adapted from Microsoft Fluent Emoji under MIT License”; that alone does not establish licensing for every goose and logo in this folder. Preserve provenance and identify unresolved asset licensing rather than assigning a blanket license. Use the supplied artwork and keep its provenance with the assets.

## Verification before review

- Run `npm ci`, `npm run lint`, `npm run check:workflow`, `npm run check:isolation`, `npm run check:factory-field`, and `npm run build`. Verify the generated page and assets with `npm run preview`.
- Check changed layouts at desktop and mobile widths. Keep intentional horizontal scrolling inside the arcade map and verify labels, keyboard focus, and screen-reader status.
- For arcade changes, exercise coin and key collection, planner write denial, coder PR access, repo-b denial, the exit fade, and the keyless identity-claim scene. Verify Pause/Play, Next scene, Replay, end state, reduced motion, offscreen pause, hidden-tab pause, and cleanup when those paths change.
- Preserve explicit human approval at the SDLC Review stage. Rerun the workflow and isolation controller checks when their markup or controllers change.

The current validation status and the scope of earlier browser checks are recorded in [VERIFICATION.md](./VERIFICATION.md).
