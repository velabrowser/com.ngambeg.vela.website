import { renderToString } from 'vue/server-renderer'
import { createApp } from './app'

// Entry untuk prerender build-time (scripts/prerender.mjs).
// Locale ditentukan dari URL (/en/... -> en, /id/... -> id) di dalam createApp.
export async function render(url: string): Promise<string> {
  const { app, router } = createApp(url)
  router.push(url)
  await router.isReady()
  return await renderToString(app)
}
