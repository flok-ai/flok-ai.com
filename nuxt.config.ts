export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxt/eslint'],
  devtools: { enabled: false },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/favicon.svg',
        },
      ],
    },
  },
  css: ['~/assets/main.css'],
  content: { experimental: { sqliteConnector: 'native' } },
  compatibilityDate: '2026-11-24',
  nitro: {
    preset: 'static',
    prerender: { routes: ['/'] },
  },
  eslint: { config: { stylistic: true } },
});
