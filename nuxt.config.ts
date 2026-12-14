// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: [
    '@sun-typeface/suit/fonts/static/woff2/SUIT.css',
    '~/assets/common.css',
    '~/assets/component.css',
    '~/assets/scss/main.scss',
    '~/assets/scss/sub.scss',
  ],
  runtimeConfig: {
    public: {
      web3formsAccessKey: '25c6fce3-55ce-4c7b-884a-1d33825fdabf',
      supabaseUrl: 'process.env.SUPABASE_URL',
      supabaseKey: 'process.env.SUPABASE_KEY',
    },
  },
})
