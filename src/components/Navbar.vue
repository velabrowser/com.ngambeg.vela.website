<template>
  <header class="fixed top-4 sm:top-6 inset-x-0 z-50 px-3 sm:px-6">
    <!-- Floating pill, Dia style: white, blurred, hairline border, soft shadow. -->
    <div
      class="mx-auto max-w-3xl h-14 rounded-full bg-white/90 backdrop-blur-xl border border-black/8 shadow-soft flex items-center justify-between gap-3 pl-2.5 pr-2"
    >
      <RouterLink
        to="/"
        class="flex items-center gap-2.5 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full"
        @click="mobileMenuOpen = false"
      >
        <img src="/vela_logo.png" alt="Vela Browser" class="w-9 h-9 rounded-xl" />
        <span class="hidden sm:block font-display font-bold text-sm text-slate-900 tracking-tight">
          {{ t('brand.name') }}
        </span>
      </RouterLink>

      <nav class="hidden md:flex items-center gap-1 text-sm font-semibold text-slate-600">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="px-3 py-1.5 rounded-full transition-colors cursor-pointer"
          :class="isActive(item) ? 'bg-black/5 text-slate-900' : 'hover:bg-black/5 hover:text-slate-900'"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-1.5">
        <div class="hidden sm:flex items-center rounded-full border border-black/8 p-0.5">
          <button
            v-for="code in langCodes"
            :key="code"
            @click="setLang(code)"
            :aria-pressed="lang === code"
            class="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide transition-colors cursor-pointer"
            :class="lang === code ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-900'"
          >
            {{ code }}
          </button>
        </div>

        <a
          :href="PLAY_STORE_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-slate-900 text-white text-xs font-bold transition-transform hover:scale-[1.03]"
        >
          <span>{{ t('nav.getApp') }}</span>
          <ArrowUpRight class="w-3.5 h-3.5" />
        </a>

        <button
          @click="toggle()"
          class="sm:hidden inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-black/8 text-xs font-bold text-slate-700 cursor-pointer"
          aria-label="Toggle language"
        >
          <Languages class="w-4 h-4 text-blue-600" />
          {{ lang.toUpperCase() }}
        </button>
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden w-9 h-9 rounded-full text-slate-700 hover:bg-black/5 transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label="Toggle Menu"
          :aria-expanded="mobileMenuOpen"
        >
          <X v-if="mobileMenuOpen" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Mobile drawer: a second pill under the first. -->
    <div
      v-if="mobileMenuOpen"
      class="md:hidden mx-auto max-w-3xl mt-2 rounded-3xl bg-white/95 backdrop-blur-xl border border-black/8 shadow-soft p-2 animate-fade-up"
    >
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="flex items-center justify-between px-4 py-3 rounded-2xl text-left font-semibold text-sm transition-colors cursor-pointer"
        :class="isActive(item) ? 'bg-black/5 text-slate-900' : 'text-slate-700 hover:bg-black/5'"
        @click="mobileMenuOpen = false"
      >
        <span>{{ item.label }}</span>
        <ArrowUpRight v-if="isActive(item)" class="w-4 h-4 text-blue-600" />
      </RouterLink>
      <div class="pt-2 mt-1 border-t border-black/5">
        <a
          :href="PLAY_STORE_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-center gap-2 w-full h-11 rounded-full bg-slate-900 text-white text-sm font-bold transition-transform hover:scale-[1.02]"
        >
          <span>{{ t('nav.getApp') }}</span>
          <ArrowUpRight class="w-4 h-4" />
        </a>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X, ArrowUpRight, Languages } from 'lucide-vue-next'
import { useI18n, PLAY_STORE_URL, type Lang } from '../i18n'

const route = useRoute()
const { t, lang, setLang, toggle } = useI18n()

const mobileMenuOpen = ref(false)
const langCodes: Lang[] = ['en', 'id']

const navItems = computed(() => [
  { label: t('nav.features'), path: '/#features' },
  { label: t('nav.privacy'), path: '/p/privacy-policy' },
  { label: t('nav.faq'), path: '/#faq' },
])

function isActive(item: { path: string }) {
  if (item.path.includes('#')) return route.path === '/' && route.hash === item.path.slice(1)
  return route.path === item.path
}
</script>
