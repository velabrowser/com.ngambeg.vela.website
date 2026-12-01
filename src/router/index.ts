import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import PrivacyPolicy from '../pages/PrivacyPolicy.vue'
import TermsOfService from '../pages/TermsOfService.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/p/privacy-policy', component: PrivacyPolicy },
    { path: '/p/terms-of-service', component: TermsOfService },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

export default router
