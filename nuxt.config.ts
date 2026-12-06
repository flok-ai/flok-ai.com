import tailwindcss from '@tailwindcss/vite';
import { workflowSchema } from './app/features/workflow/content-schema';

export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/fonts',
  ],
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
  content: {
    experimental: { sqliteConnector: 'native' },
    renderer: { anchorLinks: false },
    build: {
      markdown: {
        toc: { depth: 3 },
        highlight: { theme: 'github-dark-dimmed' },
      },
    },
  },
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
  fonts: {
    provider: 'google',
    families: [
      {
        name: 'Space Grotesk',
        weights: ['400 700'],
        styles: ['normal'],
        subsets: ['latin'],
      },
      {
        name: 'Space Mono',
        weights: [400, 700],
        styles: ['normal'],
        subsets: ['latin'],
      },
    ],
  },
});
