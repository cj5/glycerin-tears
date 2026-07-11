// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        {
          rel: 'preload',
          as: 'video',
          href: '/images/hero-3.mp4',
          type: 'video/mp4',
        }
      ]
    }
  },
  modules: ['nuxt-gtag', '@nuxt/fonts'],
  gtag: { id: 'G-974W36YVXZ' },
  fonts: {
    // Enable local downloads of Google Fonts
    provider: 'google',
    google: {
      display: 'swap' // Prevents invisible text while loading
    }
  },
  routeRules: {
    '/wp-json/wp/v2/**': {
      proxy: { to: "http://localhost:8081/**" },
    },
    '/': { prerender: true },
    '/*': { cors: false },
  },
  features: {
    // Set to false to stop global CSS inlining and use standard sheets
    inlineStyles: false
  },
  ssr: process.env.NODE_ENV !== 'production',
  devServer: { port: 8081 },
  devtools: { enabled: false },
  compatibilityDate: '2024-04-03',
})
