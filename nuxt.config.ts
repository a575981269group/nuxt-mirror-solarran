// Nuxt 3 rebuild of https://www.solarran.com/ — mirrored markup, stylesheets and assets.
export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },
  nitro: { preset: 'node-server' },
  app: {
    head: {
      title: "China Solar Module Factory - Bifacial & Half-Cut Cell Technology - Reliable Solar Power Solutions for Global Projects - China - Ran Solar",
      htmlAttrs: { lang: 'en' },
      bodyAttrs: {},
      link: [
    { rel: 'stylesheet', href: '/solarran/assets/0001-css2' },
    { rel: 'stylesheet', href: '/solarran/assets/0002-all.min.css' },
    { rel: 'stylesheet', href: '/solarran/assets/0006-style05.css' },
    { rel: 'stylesheet', href: '/solarran/assets/0016-www.solarran.com.css' },
    { rel: 'stylesheet', href: '/solarran/assets/inline-1.css' },
    { rel: 'stylesheet', href: '/solarran/assets/fonts-extra.css' },
      ],
    },
  },
})
