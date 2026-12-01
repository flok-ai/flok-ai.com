export default defineNuxtConfig({
  compatibilityDate: '2026-11-24',
  modules: ['@nuxt/content'],
  css: ['~/assets/main.css'],
  nitro: { preset: 'static', prerender: { routes: ['/'] } },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Flok — Agents move. You steer.',
      meta: [{ name: 'description', content: 'An exploration of AI native software development. Human direction, independent agents, and deliberate boundaries.' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  devtools: { enabled: false }
})
