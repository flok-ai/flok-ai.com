# AGENTS.md

## About this repo

- The public website for flok, a portfolio project built in public. Nuxt 4 and Nuxt Content, generated as a static site.
- **Audience:** people who want to understand flok, its ideas, how it works and where it stands, without reading the design history.
- Read [README.md](./README.md) for setup and checks.

## Relationship to the flok repository

- [flok-ai/flok](https://github.com/flok-ai/flok) holds the architecture, the ADRs and the project's history, including superseded decisions. It's written for building flok, not for explaining it.
- This site **explains** flok for a public audience. It summarizes the current design and links to the flok repository for detail. It doesn't copy ADRs or hold decisions of its own. Explanations, analogies and stories that the flok docs don't contain are welcome, as long as the facts match them.
- If the site and the flok repository disagree, ask the human developer (julie-ng) which one is current. Don't resolve it on your own.
- Describe what's built as built, and mark planned work as planned.
- **Planned, not built:** a scheduled check that compares this site with the flok repository and flags pages that are out of date.

## Website design and interactions

- Ask before changing accepted visual decisions. Preserve the lavender-grey palette, teal accents, orange wordmark dot, Hero artwork and its two labels, and the Built on strip.
- Keep the work-in-progress three-agent isolation illustration alongside the arcade scene. Describe the reviewer as proposed. Check broker permissions against [github-broker](https://github.com/flok-ai/github-broker) before changing role or token claims.
- [doors.mjs](./app/utils/doors.mjs) defines the one-shot arcade timeline. Preserve coin and key collection, planner write denial, coder PR access and repo-b denial, the full-sprite exit fade, and the keyless role-claim rejection. Keep the controls, screen-reader status, reduced-motion stills, and horizontal scrolling inside the map on narrow screens.
- Preserve the human Review checkpoint in [workflow.mjs](./app/utils/workflow.mjs). Merge requires explicit approval in the demo.

## Before review

- Run lint, both controller checks in `scripts/` and the static build. Preview the generated site and check changed interactions in a browser. For layout and animation changes, check desktop and mobile overflow, keyboard focus, screen-reader status, playback controls, reduced motion, and offscreen and hidden-tab pause.
- Responsive layout, arcade controls, and hydration still need a browser pass against the current Nuxt build.
- Deployment requires explicit release authorization.

## Shared instructions

Read and follow these alongside this repo’s project-specific instructions. Explicit project-specific exceptions override shared defaults; otherwise both apply.

- [Working practices](./.agents/shared/working-practices.md)
- [Communication and writing](./.agents/shared/communication.md)
- [Cross-session memory](./.agents/shared/memory.md)
- [Git & GitHub workflow](./.agents/shared/github-workflow.md)
