import { inject } from '@vercel/analytics';

export default defineNuxtPlugin(() => {
  // The Analytics Nuxt module's optional peer only supports Vue Router 4.
  inject({
    framework: 'nuxt',
    basePath: import.meta.env.VITE_VERCEL_OBSERVABILITY_BASEPATH,
  }, import.meta.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG);
});
