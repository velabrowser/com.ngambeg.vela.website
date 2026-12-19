import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-09-13',
  devtools: { enabled: false },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0, maximum-scale=5.0' },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { name: 'author', content: 'Ngambeg Cyber Media' },
        { name: 'theme-color', content: '#0B1220' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Vela Browser' },
        { property: 'og:image', content: 'https://vela.ngambeg.com/vela_logo.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://vela.ngambeg.com/vela_logo.png' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/vela_logo.png' },
        { rel: 'apple-touch-icon', href: '/vela_logo.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap',
        },
      ],
    },
  },

  modules: ['@nuxtjs/i18n'],

  i18n: {
    baseUrl: 'https://vela.ngambeg.com',
    defaultLocale: 'en',
    strategy: 'prefix',
    locales: [
      { code: 'en', language: 'en', name: 'English' },
      { code: 'id', language: 'id', name: 'Bahasa Indonesia' },
    ],
    // Old unprefixed paths ('/', '/p/...') redirect to the matching locale.
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'vela-lang',
      redirectOn: 'no prefix',
    },
  },

  vite: {
    plugins: [tailwindcss()],
    server: {
      // lerd proxies the site's own domains, so Vite's Host check would otherwise
      // answer 403. Covers `<site>.test` and worktree `<branch>.<site>.test`
      // subdomains, plus the `.localhost` TLD lerd uses with DNS disabled.
      allowedHosts: ['.test', '.localhost'],
    },
  },

  devServer: { host: '0.0.0.0', port: 3000 },

  routeRules: {
    // HTML is rendered by the Worker, so security headers come from Nitro
    // (public/_headers only covers static assets).
    '/**': {
      headers: {
        'x-content-type-options': 'nosniff',
        'x-frame-options': 'DENY',
        'referrer-policy': 'strict-origin-when-cross-origin',
        'permissions-policy': 'geolocation=(), microphone=(), camera=()',
      },
    },
  },

  nitro: {
    preset: 'cloudflare_module',
  },
})
