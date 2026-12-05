import tailwindcss from '@tailwindcss/vite';
import { workflowSchema } from './app/features/workflow/content-schema';

export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxt/eslint', '@vercel/analytics'],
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
  css: ['~/assets/tailwind.css'],
  content: { experimental: { sqliteConnector: 'native' } },
  compatibilityDate: '2026-11-24',
  nitro: {
    preset: 'static',
    prerender: { routes: ['/'] },
  },
  vite: { plugins: [tailwindcss()] },
  hooks: {
    'content:file:afterParse' ({ collection, content }) {
      if (collection.name === 'workflow') {
        // Catch invalid stage copy before prerendering the workflow board.
        workflowSchema.parse(content);
      }
    },
  },
  eslint: { config: { stylistic: true } },
});
