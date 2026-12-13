import { watch } from 'vue'
import { createApp } from './app'
import { localeFromPath, localizedPath, stripLocalePrefix, useI18n } from './i18n'
import './index.css'

const { app, router } = createApp()
const { lang, setLang } = useI18n()

router.isReady().then(() => {
  // Locale mengikuti URL agar render pertama cocok dengan HTML prerender
  // (EN untuk /en/..., ID untuk /id/...; path lama tanpa prefix adalah stub redirect, bukan SPA).
  setLang(localeFromPath(router.currentRoute.value.path))
  app.mount('#app')

  // Toggle bahasa menavigasi ke URL lokal yang setara.
  watch(lang, () => {
    const current = router.currentRoute.value.path
    const target = localizedPath(stripLocalePrefix(current))
    if (target !== current) router.push(target)
  })
  router.afterEach((to) => {
    setLang(localeFromPath(to.path))
  })
})
