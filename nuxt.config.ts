import { defineNuxtConfig } from 'nuxt/config';

export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: [
    '@pinia/nuxt',
    '@element-plus/nuxt',
    '@nuxtjs/i18n'
  ],
  typescript: {
    typeCheck: false
  },
  compatibilityDate: '2025-09-13',
  
  // Element Plus configuration
  elementPlus: {
    /** Options */
    themes: ['dark'],
  },

  // i18n configuration
  i18n: {
    locales: [
      {
        code: 'en',
        name: 'English',
        file: './locales/en.json'
      },
      {
        code: 'es',
        name: 'Español',
        file: './locales/es.json'
      }
    ],
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    }
  },
  
  // Runtime config for environment variables
  runtimeConfig: {
    // Private keys (only available on server-side)
    jwtSecret: process.env.JWT_SECRET,
    databaseUrl: process.env.DATABASE_URL,
    
    // Public keys (exposed to client-side)
    public: {
      apiBase: process.env.API_BASE,
      appName: process.env.APP_NAME,
      logoUrl: process.env.LOGO_URL,
      nodeEnv: process.env.NODE_ENV
    }
  },

  // CSS framework
  css: ['~/assets/css/main.css']
})