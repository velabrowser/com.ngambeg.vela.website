<script setup lang="ts">
import { SITE_URL } from '~/utils/site'

const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://ngambeg.com/#organization',
      name: 'Ngambeg Cyber Media',
      url: 'https://ngambeg.com/',
      logo: 'https://ngambeg.com/ngambeg_logo.png',
      email: 'support@ngambeg.com',
    },
    {
      '@type': 'WebSite',
      '@id': 'https://vela.ngambeg.com/en#website',
      url: 'https://vela.ngambeg.com/en',
      name: 'Vela Browser',
      publisher: {
        '@id': 'https://ngambeg.com/#organization',
      },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://vela.ngambeg.com/en#app',
      name: 'Vela Browser',
      url: 'https://vela.ngambeg.com/en',
      description:
        'Vela Browser is a privacy-first Android browser with built-in uBlock Origin, encrypted DNS, an in-browser proxy, downloads, and consent-gated torrents.',
      applicationCategory: 'BrowserApplication',
      operatingSystem: 'Android',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: {
        '@id': 'https://ngambeg.com/#organization',
      },
      image: 'https://vela.ngambeg.com/vela_logo.png',
      featureList: [
        'uBlock Origin',
        'Encrypted DNS',
        'Private tabs',
        'Quick-access home',
        'Download manager',
        'Page translation',
      ],
    },
  ],
}

useHead(() => ({
  htmlAttrs: { lang: locale.value },
  bodyAttrs: {
    class: 'bg-slate-50 text-slate-900 antialiased selection:bg-cyan-500 selection:text-white',
  },
  link: [
    { rel: 'alternate', hreflang: 'en', href: `${SITE_URL}${switchLocalePath('en')}` },
    { rel: 'alternate', hreflang: 'id', href: `${SITE_URL}${switchLocalePath('id')}` },
    { rel: 'alternate', hreflang: 'x-default', href: `${SITE_URL}${switchLocalePath('en')}` },
  ],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd) }],
}))
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-blue-500 selection:text-white">
    <Navbar />
    <main class="flex-1">
      <NuxtPage />
    </main>
    <Footer />
  </div>
</template>
