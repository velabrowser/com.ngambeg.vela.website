<template>
  <header class="sticky top-0 z-50 nav-blur">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
      <!-- Brand Logo & Title -->
      <RouterLink
        to="/"
        class="flex items-center gap-3 text-left group cursor-pointer focus:outline-none shrink-0"
        @click="mobileMenuOpen = false"
      >
        <div
          class="relative w-10 h-10 rounded-xl overflow-hidden shadow-sm border border-blue-500/20 group-hover:scale-105 transition-transform duration-200 bg-vela-navy"
        >
          <img src="/vela_logo.png" alt="Vela Browser" class="w-full h-full object-cover" />
        </div>
        <div class="flex flex-col">
          <span
            class="font-display font-extrabold text-base sm:text-lg text-slate-900 tracking-tight leading-tight"
          >
            {{ t('brand.name') }}
          </span>
          <span class="text-[11px] text-blue-500 font-semibold tracking-wide uppercase">
            {{ t('brand.tagline') }}
          </span>
        </div>
      </RouterLink>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-6">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          :class="`text-sm font-semibold transition-colors cursor-pointer relative py-1 ${
            route.path === item.path
              ? 'text-blue-600 font-bold'
              : 'text-slate-600 hover:text-blue-500'
          }`"
        >
          {{ item.label }}
          <span
            v-if="route.path === item.path"
            class="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
          />
        </RouterLink>

        <!-- Language toggle -->
        <div class="flex items-center rounded-xl border border-slate-200 bg-white p-0.5">
          <button
            v-for="code in langCodes"
            :key="code"
            @click="setLang(code)"
            :aria-pressed="lang === code"
            class="px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
            :class="
              lang === code ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-900'
            "
          >
            {{ code }}
          </button>
        </div>

        <a
          :href="PLAY_STORE_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-gradient hover:brightness-110 transition-all"
        >
          <span>{{ t('nav.getApp') }}</span>
          <ArrowUpRight class="w-3.5 h-3.5" />
        </a>
      </nav>

      <!-- Mobile: language + hamburger -->
      <div class="flex md:hidden items-center gap-2">
        <button
          @click="toggle()"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700"
          aria-label="Toggle language"
        >
          <Languages class="w-4 h-4 text-blue-500" />
          {{ lang.toUpperCase() }}
        </button>
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="p-2 rounded-xl text-slate-700 hover:bg-slate-100 active:bg-slate-200 transition-colors focus:outline-none"
          aria-label="Toggle Menu"
        >
          <X v-if="mobileMenuOpen" class="w-6 h-6" />
          <Menu v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <!-- Mobile Drawer -->
    <div
      v-if="mobileMenuOpen"
      class="md:hidden border-t border-slate-200 bg-white px-4 py-5 animate-fade-up"
    >
      <div class="flex flex-col gap-2">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          :class="`flex items-center justify-between px-4 py-3 rounded-xl text-left font-semibold text-sm transition-colors ${
            route.path === item.path
              ? 'bg-blue-50 text-blue-600'
              : 'text-slate-700 hover:bg-slate-50'
          }`"
          @click="mobileMenuOpen = false"
        >
          <span>{{ item.label }}</span>
          <span v-if="route.path === item.path" class="w-2 h-2 rounded-full bg-blue-600" />
        </RouterLink>

        <div class="pt-3 mt-2 border-t border-slate-100">
          <a
            :href="PLAY_STORE_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white bg-brand-gradient hover:brightness-110 transition-all"
          >
            <span>{{ t('gp.googlePlay') }}</span>
            <ArrowUpRight class="w-4 h-4" />
          </a>
        </div>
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
</script>
