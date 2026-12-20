import tailwindcss from '@tailwindcss/vite'

/** HTML halaman konten: cache browser pendek, stale-while-revalidate di proxy. */
const HTML_CACHE = { 'cache-control': 'public, max-age=300, stale-while-revalidate=86400' }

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
        // Font self-hosted: preload hanya body font, sisanya swap saat dipakai.
        {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: '/fonts/roboto.woff2',
          crossorigin: '',
        },
        // LCP hero image.
        { rel: 'preload', as: 'image', href: '/screenshots/01-home.webp', fetchpriority: 'high' },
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
    // Halaman konten statis: dirender saat build dan disajikan langsung dari edge
    // Cloudflare, tanpa memanggil Worker. Cache pendek agar konten baru saat deploy
    // cepat terlihat. Header keamanan untuk aset ini ada di public/_headers.
    '/en': { prerender: true, headers: HTML_CACHE },
    '/id': { prerender: true, headers: HTML_CACHE },
    '/en/p/**': { prerender: true, headers: HTML_CACHE },
    '/id/p/**': { prerender: true, headers: HTML_CACHE },
  },

  experimental: {
    // Pisahkan payload dari HTML agar bisa di-cache terpisah.
    payloadExtraction: true,
  },

  nitro: {
    preset: 'cloudflare_module',
  },
})
