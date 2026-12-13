import { createApp } from './app'
import { applyStoredLang } from './i18n'
import './index.css'

const { app, router } = createApp()

// Mount setelah router siap agar route awal terbaca benar saat hydration
// (nav aktif & RouterView cocok dengan HTML prerender).
router.isReady().then(() => {
  app.mount('#app')

  // Locale tersimpan diterapkan setelah mount: render pertama harus sama
  // dengan HTML prerender (en) agar hydration tidak mismatch.
  applyStoredLang()
})
