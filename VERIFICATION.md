# Verification

## Before review

Start Nuxt locally with `npm run dev` and use the localhost URL printed in the terminal. This is a self-contained Nuxt Content application. Content lives in the repository, and Nuxt uses embedded SQLite. Local verification needs no separate database service or credentials. Verify application behavior locally. Vercel PR previews require sign-in and should be skipped for these checks.

For HTTP status checks, request the route directly from the local Nuxt server, for example `curl -i -H 'Accept: text/html' http://localhost:3000/does-not-exist`. Check the status line and the response body. A missing route should return HTTP 404 and show the Flok error page.

Run the [quality checks](./README.md#quality-checks) and use `npm run preview` to inspect the generated page and assets. For changed layouts and interactions, check desktop and mobile widths, keyboard focus, label legibility, contrast, and accessible status updates. Verify that narrow screens scroll within each drawing area.

- **Factory Field:** Check startup, reserved sandbox handoffs, the review and rework loop, and hover, focus, and tap inspection.
- **Just-in-time access:** Check conveyor entry, coin retention, separate key issuance, planner write denial, coder PR access, and completion. When the broker diagrams change, check their layout in short and narrow viewports and confirm focus returns to the opener.
- **Both animations:** Review a static layout before animating changes to scene composition. For changed playback or lifecycle behavior, exercise Play/Pause, Next beat or Next scene, Replay, end state, reduced motion, offscreen and hidden-tab pauses, and cleanup on unmount.
- **Dormant SDLC workflow:** Preserve explicit human approval at the Review checkpoint. Exercise it when changing workflow behavior.

## Current Nuxt baseline

On 2 December 2026, GitHub Actions passed a clean npm install, ESLint, the workflow and isolation controller checks, and the Nuxt static build. Local checks also confirmed that `npm run preview` serves the generated homepage and that the Nuxt CLI can load Content through the `better-sqlite3` fallback. [CI run](https://github.com/flok-ai/flok-ai.com/actions/runs/46820017271)

Chromium checks on the Nuxt static build covered Arcade hydration, playback controls, keyboard access, reduced motion, and Canvas resizing at 1440 × 900 and 390 × 844. The mobile check exercised horizontal scrolling in the map. Tab visibility was simulated in the hydrated page. Nuxt deployment is pending.

## Factory Field

ESLint, both controller checks, the four Factory Field engine tests, and Nuxt static generation passed on 4 December 2026. Nuxt preview served the generated section. The local container used Node’s SQLite connector with dependency install scripts skipped because the optional SQLite fallback needs Python.

Chromium checked the full-width band and grid alignment at 320, 390, 760, 1100, and 1440 px. Four equal-width SVG states matched the standalone prototype. Browser checks covered reservations and handoffs, the review loop, keyboard and touch inspection, replay, reduced motion, and offscreen and simulated hidden-tab pauses. A temporary Nuxt build exercised component unmount and remount.

## Tailwind refactor

The static homepage matched the pre-refactor Chromium screenshots at 11 viewport widths from 320 to 1500 px. Chromium also covered arcade controls, mobile map scrolling, and both diagram dialogs, including keyboard focus and the sequence layout in short desktop windows. A temporary build with the dormant demos enabled matched their original layout at 390, 761, and 1440 px. Workflow approval and replay were checked in that build.

ESLint, both controller checks, and Nuxt static generation passed after installing from the existing lockfile with `npm ci --ignore-scripts`. The verification container lacks Python for the `better-sqlite3` fallback build. Nuxt Content used its configured Node SQLite connector.

## Historical prototype checks

Checked on 2026-11-24.

### Passed

- `node scripts/build-preview.mjs`: generated `preview-dist/` and the self-contained `flok-preview.html` from the Nuxt template, CSS, shared controller, and artwork.
- JavaScript syntax checks for the shared controller, preview builder, and static server.
- `node scripts/check-workflow.mjs`: controller-level tests cover initial viewport gating; automatic Define → Build → Verify → Review progression; no automatic passage beyond human review; explicit demo approval; end-of-demo behavior; replay; pause/play; offscreen and hidden-tab timer cancellation; manual selection and `aria-pressed`; focus after approval; reduced-motion defaults; and lifecycle cleanup.
- HTML parser checks: one H1, unique IDs, valid in-page anchor targets, five stage selectors in order, image alternative attributes, no remaining local asset references or module imports in the standalone preview, and no external CSS imports.
- The supplied pixel flock image was copied without editing. Attribution was copied from the supplied asset directory.

Controller tests use a small DOM adapter, not an actual browser.

### Blocked / not verified

- Dependency download: package registry DNS lookup failed in this environment. No `node_modules` or lockfile was generated.
- Nuxt compilation, Content initialization, prerendering, hydration, and `.output/public/` output are not verified.
- The local static server was denied permission to listen on `127.0.0.1:4173`.
- Browser automation rejected a `file:` URL. No alternative browser route was attempted after that policy denial.
- No browser screenshots, visual layout verification, responsive rendering results, or real-browser interaction results are available.
- Exact current content on `julie.io/ai-native-sdlc` and `flok-ai.github.io` was inaccessible. No claim of content migration is made.

### Update — isolation section

- Added check:isolation: bounded scroll hops, frame coalescing, reduced-motion reset, hidden-tab cancellation, observer/listener cleanup. Passed.
- Preview generation and syntax checks passed. Three agent images are embedded, accessible label IDs resolve, and no local src references remain in the standalone HTML.
- Local HTTP preview now starts successfully on 127.0.0.1:4173. It is running in a retained task terminal session.
- Actual browser inspection at 1440px desktop, 390px mobile, and 320px mobile: no document horizontal overflow; token cards contain their content; all goose images decoded; scrolling produced different goose transforms; console log list was empty.
- Browser viewport overrides were reset afterward. Reduced-motion behavior was tested at controller level, not through operating-system preference emulation.
- The Nuxt/Content production build remains unverified. Initial blocked localhost/browser verification statements above are historical, superseded by this update.

### Sprite refinement update

Purple sprite replaced with a cleaned generated variant; reviewer replaced by pink. Individual goose images are mirrored with CSS scaleX(-1); only the inner image is flipped, preserving the hop transform. CSS dimensions are exactly halved at all three existing breakpoints (95/80/73px). The standalone preview includes all assets and passes source checks for these changes. Browser automation could not reconnect during this refinement (browser.user unavailable), so the earlier screenshot and responsive checks predate these image and sizing edits.

### Additional door experiment

Saved #doors after the existing isolation illustration; original diagram retained. JavaScript syntax and preview build passed. Pure model assertions passed for key acquisition, allowed read, denied push and PR, backward/upward rotated recoil, retained key, final state, and bounds across 280/350/640/1050px layouts. Browser controls exercised Replay and Next scene through allowed read and both denied outcomes. No console errors were reported. 1280px desktop and 390px mobile showed no document overflow; the compact canvas was 348×595 CSS pixels. Browser viewport overrides were reset. Production Nuxt build remains unverified.

### Two-agent refinement

Preview rebuilt; pure-model checks passed for the planner/coder handoff, separate key collection, role-specific outcomes on the two remaining doors, recoil, and responsive bounds. Browser controls confirmed coder pickup and successful read/push entries; console errors were empty. The original isolation section is retained. The earlier three-door/single-agent notes are superseded by this sequence.

### Identity-claim coda

Preview build and syntax passed. Model checks confirmed claim before reply, original planner identity and key retained, no access grant, left-facing exit, and final invisibility across four widths. Browser scene stepping and full-scene screenshot confirmed both callouts and exit status; error log was empty.


### Arcade room map — 28 November 2026
Replaced the single-floor doors scene with a 900×490 logical Canvas map: connected Flok Platform and GitHub rooms in subdued slate. Geese use a new native pixel silhouette with a slender upright neck, small head, pale front and compact trailing body. Purple planner and teal coder move concurrently in two-pixel steps, with simple alternating feet. Kubernetes text is rotated along the identity pipe. Credential Exchange accepts a K identity coin; its role screen blinks in the agent color before the separate ceiling pipe drops a matching key.
Four GitHub doors illustrate repo-a contents read/write and pull_requests write, plus repo-b contents read. Coder can use the three repo-a actions but is rejected by repo-b; planner can only read. These repository names are illustrative. The keyless planner identity-claim coda remains. This replaces the earlier 40-second single-agent timeline; the map runs 48 seconds once, with Pause, Replay and Next scene. Visibility pause, reduced-motion stills, resize and disposal remain. On narrow screens the map scrolls horizontally to preserve readable labels. Platform services room is still deferred.
Validation: preview build and syntax check pass; deterministic timeline assertions check finite positions, planner write rejection, coder write and PR access, repo-b rejection and keyless coda. Browser rendered map and Next scene/Replay checked; no browser console errors. Nuxt dependency install/static production build remain unverified.


Arcade refinement: exchange cabinet now has a stepped cap, twin indicator lights, header rivets, side rails, screen bezel and a recessed lower panel with chunky vents/buttons, all in subdued slate. Feet are static. Both completed work routes and the keyless identity-claim coda now exit downward through a visible gap at the bottom of the connector. Exit position checks and syntax/preview builds pass; browser screenshot confirms cabinet details and opening.

Exit refinement: geese now fade to zero opacity as they approach the bottom connector opening, instead of walking off the canvas. Body, carried key and role label fade together. Applied to both work routes and the identity-claim coda. Pure timeline fade assertions and preview build pass.

Exchange staging refinement: both agents now start without a coin or access key, wait 0.8 seconds for a K identity coin, then approach the machine. A new identity coin drops for each agent, not only the first. Keys drop in coarse four-pixel steps over 0.45 seconds and are collected only at local second 5. Left ceiling lowered to y130; shorter pipes end at y220. Cabinet centered at x220/y~285 in the left room. Speech leader lines now anchor to the goose head and machine cap. Identity-claim rejection displays a red X and red lamps, replacing ready during the response. Preview/syntax and deterministic empty-arrival/issuance checks pass; browser still at second43 confirms speech anchors, centered cabinet and red rejection state.

Exit fade correction: routes continue downward to y430; opacity stays full until the whole goose clears the y326 exit boundary (sprite anchor >382), then fades over 48 logical pixels. Applied to planner, coder and identity-claim coda. Timeline boundary assertions and preview build pass.

Layout cleanup: centered controls; removed visible scopes strip, narration and caption below map (narration retained for screen readers). Pipes widened to 26px, lips to 48px; centers x93 and x347 midway between cabinet sides and room walls. Both labels rotated: Kubernetes left, GitHub right. Cabinet lowered 20px; approach, coin/key drops and speech anchor adjusted accordingly. Preview/syntax pass; browser screenshot confirms layout and console has no errors.

Removed the arcade top bar (Identity → scoped access / Illustrative demo) and its controller reference. Preview build and syntax check pass.

Fixed completed planner reappearance: return null once its work timeline ends at second21, before opacity recomputation could resurrect it at the start. Only the explicit keyless identity-claim coda may return at second38. Assertions cover no planner in seconds21–38 and no key/coin throughout coda; build and syntax pass.
