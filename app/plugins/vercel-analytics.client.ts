// Uses Vercel's framework-independent inject() to avoid the Nuxt module's Vue Router 4 peer.
// Forward the optional build-time base path and client config read by Vercel's Nuxt adapter.
// Vite exposes those settings through import.meta.env with the VITE_ prefix.
// https://github.com/vercel/analytics/blob/main/packages/web/src/nuxt/runtime/utils.ts
// https://vercel.com/docs/analytics/package#dynamic-configuration
import { inject } from '@vercel/analytics';

export default defineNuxtPlugin(() => {
  inject({
    framework: 'nuxt',
    basePath: import.meta.env.VITE_VERCEL_OBSERVABILITY_BASEPATH,
  }, import.meta.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG);
});
