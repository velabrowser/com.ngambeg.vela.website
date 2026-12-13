import { createSSRApp } from 'vue'
import { createMemoryHistory, createWebHistory } from 'vue-router'
import App from './App.vue'
import { createAppRouter } from './router'
import { localeFromPath, setLang, stripLocalePrefix } from './i18n'

// Dipakai client (tanpa url: web history, hydration) dan
// prerender server (dengan url: memory history, renderToString).
export function createApp(url?: string) {
  const router = createAppRouter(url === undefined ? createWebHistory() : createMemoryHistory())

  // Skema URL bahasa: rute dasar berprefix /en/... (router/index.ts), dicerminkan ke /id/...
  // dengan komponen yang sama. Path lama tanpa prefix bukan rute SPA (stub redirect prerender).
  for (const record of router.getRoutes()) {
    const component = record.components?.default
    if (!component || record.path.includes('*') || record.path === '/id' || record.path.startsWith('/id/')) continue
    const base = stripLocalePrefix(record.path)
    router.addRoute({
      path: base === '/' ? '/id' : `/id${base}`,
      name: typeof record.name === 'string' ? `${record.name}-id` : undefined,
      component,
    })
  }

  if (url !== undefined) setLang(localeFromPath(url))

  const app = createSSRApp(App).use(router)
  return { app, router }
}
