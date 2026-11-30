export default defineNuxtConfig({
  compatibilityDate: '2026-11-05',
  css: ['~/assets/base.css'],
  vite: { ssr: { noExternal: ["unctx"] } },
  devtools: { enabled: false },
  nitro: { prerender: { routes: ['/', '/en'], crawlLinks: false } },
  app: { head: { link: [{ rel: 'icon', href: '/assets/cauce-icon.svg', type: 'image/svg+xml' }] } },
})
