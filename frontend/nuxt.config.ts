// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss'
  ],

  // Disable components auto-import to avoid Windows path bug
  components: false,

  vite: {
    resolve: {
      alias: {
        'plugin-vue:export-helper': require.resolve('vue/dist/vue.runtime.esm-bundler.js')
      }
    }
  },

  devServer: {
    port: 5173
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:3005'
    }
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Fullstack App - Nuxt 3 + NestJS',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Modern fullstack application with Nuxt 3 and NestJS' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  }
})
