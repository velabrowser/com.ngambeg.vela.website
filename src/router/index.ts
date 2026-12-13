import { createRouter, type RouterHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import PrivacyPolicy from '../pages/PrivacyPolicy.vue'
import TermsOfService from '../pages/TermsOfService.vue'

export function createAppRouter(history: RouterHistory) {
  return createRouter({
    history,
  // Skema URL bahasa: rute dasar EN berprefix /en/...; cerminan /id/... ditambahkan di app.ts.
  // Path lama tanpa prefix ('/', '/p/...') bukan rute SPA, hanya stub redirect hasil prerender.
  routes: [
    { path: '/en', component: Home },
    { path: '/en/p/privacy-policy', component: PrivacyPolicy },
    { path: '/en/p/terms-of-service', component: TermsOfService },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

}
