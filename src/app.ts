import { createSSRApp } from 'vue'
import { createMemoryHistory, createWebHistory } from 'vue-router'
import App from './App.vue'
import { createAppRouter } from './router'

// Dipakai client (tanpa url: web history, hydration) dan
// prerender server (dengan url: memory history, renderToString).
export function createApp(url?: string) {
  const router = createAppRouter(url === undefined ? createWebHistory() : createMemoryHistory())
  const app = createSSRApp(App).use(router)
  return { app, router }
}
