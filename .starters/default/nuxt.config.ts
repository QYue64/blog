import { joinURL } from 'ufo'

export default defineNuxtConfig({
  // https://github.com/nuxt-themes/alpine
  extends: '@nuxt-themes/alpine',

  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: joinURL(process.env.NUXT_APP_BASE_URL || '/', 'favicon.svg') }
      ]
    }
  },

  modules: [
    // https://github.com/nuxt-modules/plausible
    '@nuxtjs/plausible',
    // https://github.com/nuxt/devtools
    '@nuxt/devtools'
  ],

  nitro: {
    prerender: {
      routes: ['/']
    }
  }
})
