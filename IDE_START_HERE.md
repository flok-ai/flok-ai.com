# Start here

Work in the existing [Flok website repository](https://github.com/flok-ai/flok-ai.github.io). Read the [README](./README.md) for local commands and [HANDOFF.md](./HANDOFF.md) for the accepted design and animation behavior.

1. Use the existing dev container and its separate agent identity for GitHub work. Verify the account and signing setup before pushing. Use an agent branch and a pull request for changes to `main`.
2. Run `npm ci` and `npm run dev` with Node 24 LTS. Use `npm run build` and `npm run preview` to check the generated site.
3. Edit Hero and Principles content under [content/](./content/). Update [content.config.ts](./content.config.ts) when changing the shape of the data. The rest of the landing page is composed in [app/app.vue](./app/app.vue).
4. Run lint, both controller checks, and the static build before review. Exercise any changed interactions in a browser using the [handoff checklist](./HANDOFF.md#verification-before-review).

Nuxt deployment is pending and requires explicit release authorization. Article migration is a later content task.
