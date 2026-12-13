import { createSSRApp } from 'vue'
import { createMemoryHistory, createWebHistory } from 'vue-router'
import App from './App.vue'
import { createAppRouter } from './router'
import { localeFromPath, setLang } from './i18n'

// Dipakai client (tanpa url: web history, hydration) dan
// prerender server (dengan url: memory history, renderToString).
export function createApp(url?: string) {
  const router = createAppRouter(url === undefined ? createWebHistory() : createMemoryHistory())

  // Mirror routes Indonesia: /id + path dasar, komponen sama.
  for (const record of router.getRoutes()) {
    const component = record.components?.default
    if (!component || record.path.includes('*') || record.path === '/id' || record.path.startsWith('/id/')) continue
    router.addRoute({
      path: record.path === '/' ? '/id' : `/id${record.path}`,
      name: typeof record.name === 'string' ? `${record.name}-id` : undefined,
      component,
    })
  }

  if (url !== undefined) setLang(localeFromPath(url))

  const app = createSSRApp(App).use(router)
  return { app, router }
}
