# AGENTS.md

## About this repo

- The public website for flok, a portfolio project built in public. Nuxt 4 and Nuxt Content, generated as a static site.
- **Audience:** people who want to understand flok, its ideas, how it works and where it stands, without reading the design history.
- Read [README.md](./README.md) for setup, checks, and source locations and [DESIGN.md](./DESIGN.md) for the visual system and motion patterns. Don't change accepted visual decisions without asking.

## Design and assets

- Follow the upstream specification linked at the top of [DESIGN.md](./DESIGN.md) when updating its sections or tokens.
- Record the source and license of imported artwork alongside the asset. See [NOTICE](./NOTICE) for the site’s asset provenance.

## Nuxt and Vue

Read the [Nuxt and Vue conventions](./.agents/rules/nuxt-vue.md) and use the [Vue components skill](./.agents/skills/vue-components/SKILL.md) when adding or extracting a section.

## Homepage release edits

- When sections move or come out of the release, check the header navigation, hero action, section numbering, and in-page links against what actually renders. Keep dormant sections in the code unless their removal is part of the task.
- During interactive pairing, use the current checkout for the task branch so Julie can review changes in her local Nuxt server. Coordinate before switching if another session is using the checkout.

## Relationship to the flok repository

- [flok-ai/flok](https://github.com/flok-ai/flok) holds the architecture, the ADRs and the project's history, including superseded decisions. It's written for building flok, not for explaining it.
- This site **explains** flok for a public audience. It summarizes the current design and links to the flok repository for detail. It doesn't copy ADRs or hold decisions of its own. Explanations, analogies and stories that the flok docs don't contain are welcome, as long as the facts match them.
- If the site and the flok repository disagree, ask the human developer (julie-ng) which one is current. Don't resolve it on your own.
- Describe what's built as built, and mark planned work as planned.
- **Planned, not built:** a scheduled check that compares this site with the flok repository and flags pages that are out of date.

## Before review

- Run the [quality checks](./README.md#quality-checks) and follow the [browser verification guidance](./VERIFICATION.md#before-review) for changed interactions.
- Deployment requires explicit release authorization.

## Shared instructions

Read and follow these alongside this repo’s project-specific instructions. Explicit project-specific exceptions override shared defaults; otherwise both apply.

- [Working practices](./.agents/shared/working-practices.md)
- [Communication and writing](./.agents/shared/communication.md)
- [Cross-session memory](./.agents/shared/memory.md)
- [Git & GitHub workflow](./.agents/shared/github-workflow.md)
