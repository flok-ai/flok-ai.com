export default defineNuxtConfig({
  compatibilityDate: '2026-11-24',
  modules: ['@nuxt/content'],
  content: { experimental: { sqliteConnector: 'native' } },
  css: ['~/assets/main.css'],
  nitro: { preset: 'static', prerender: { routes: ['/'] } },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  devtools: { enabled: false }
})
