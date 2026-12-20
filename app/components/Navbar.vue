<template>
  <header ref="navRoot" class="fixed top-0 inset-x-0 z-50 nav-blur">
    <nav class="relative max-w-6xl mx-auto h-16 lg:h-[72px] px-5 sm:px-8 flex items-center justify-between">
      <NuxtLink
        :to="localePath('/')"
        class="flex items-center gap-2.5 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
        @click="mobileMenuOpen = false"
      >
        <img src="/vela_logo.png" alt="Vela Browser" class="w-8 h-8 rounded-lg" />
        <span class="font-display font-bold text-sm tracking-tight text-slate-900">
          {{ t('brand.name') }}
        </span>
      </NuxtLink>

      <div class="hidden md:flex items-center gap-7">
        <NuxtLink
          v-for="item in navItems"
          :key="item.path"
          :to="localePath(item.path)"
          class="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          :class="isActive(item) && 'text-slate-900'"
        >
          {{ item.label }}
        </NuxtLink>

        <div v-for="panel in panels" :key="panel.key">
          <button
            type="button"
            class="flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            :class="openPanel === panel.key && 'text-slate-900'"
            :aria-expanded="openPanel === panel.key"
            :aria-controls="`catalog-${panel.key}-panel`"
            aria-haspopup="true"
            @click="togglePanel(panel.key)"
          >
            {{ panel.label }}
            <ChevronDown class="w-3.5 h-3.5 transition-transform duration-200" :class="openPanel === panel.key && 'rotate-180'" />
          </button>
        </div>
      </div>

      <template v-for="panel in panels" :key="`mega-${panel.key}`">
        <div
          v-if="openPanel === panel.key"
          :id="`catalog-${panel.key}-panel`"
          class="absolute inset-x-0 top-full mt-3 w-auto max-h-[70vh] overflow-y-auto rounded-2xl bg-white shadow-float p-4"
        >
          <div v-if="panel.items.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            <a
              v-for="item in panel.items"
              :key="item.url"
              :href="item.url"
              target="_blank"
              rel="noopener"
              class="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              @click="openPanel = null"
            >
              <img v-if="item.icon" :src="item.icon" alt="" class="w-10 h-10 rounded-xl shrink-0" width="40" height="40" loading="lazy" decoding="async" />
              <span class="min-w-0">
                <span class="flex flex-wrap items-center gap-1.5 font-semibold text-sm text-slate-900">
                  {{ item.name }}
                  <span
                    class="rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none"
                    :class="isPublished(item) ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'"
                  >
                    {{ isPublished(item) ? t('catalog.published') : t('catalog.unpublished') }}
                  </span>
                  <ArrowUpRight class="w-3 h-3 text-slate-400" />
                </span>
                <span v-if="desc(item)" class="block text-xs leading-relaxed text-slate-500 mt-0.5 line-clamp-2">{{ desc(item) }}</span>
              </span>
            </a>
          </div>
          <a
            v-else
            :href="FALLBACK_ITEM.url"
            target="_blank"
            rel="noopener"
            class="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            @click="openPanel = null"
          >
            <span class="min-w-0">
              <span class="flex items-center gap-1 font-semibold text-sm text-slate-900">
                {{ FALLBACK_ITEM.name }}
                <ArrowUpRight class="w-3 h-3 text-slate-400" />
              </span>
            </span>
          </a>
        </div>
      </template>

      <div class="flex items-center gap-4">
        <div class="hidden sm:flex items-center gap-2">
          <button
            v-for="code in langCodes"
            :key="code"
            @click="setLang(code)"
            :aria-pressed="locale === code"
            class="text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            :class="locale === code ? 'text-slate-900' : 'text-slate-400 hover:text-slate-900'"
          >
            {{ code }}
          </button>
        </div>

        <a
          :href="PLAY_STORE_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden sm:inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-slate-900 text-white text-sm font-bold transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <span>{{ t('nav.getApp') }}</span>
          <ArrowUpRight class="w-4 h-4" />
        </a>

        <button
          @click="setLang(locale === 'id' ? 'en' : 'id')"
          class="sm:hidden text-xs font-bold uppercase tracking-wide text-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          aria-label="Toggle language"
        >
          {{ locale.toUpperCase() }}
        </button>
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden w-9 h-9 rounded-full text-slate-900 hover:bg-black/5 transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label="Toggle Menu"
          :aria-expanded="mobileMenuOpen"
        >
          <X v-if="mobileMenuOpen" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </nav>

    <!-- Full-screen mobile menu under the bar. -->
    <div
      v-if="mobileMenuOpen"
      class="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-white px-5 sm:px-8 pt-6 pb-10 flex flex-col overflow-y-auto"
    >
      <NuxtLink
        v-for="item in navItems"
        :key="item.path"
        :to="localePath(item.path)"
        class="flex items-center justify-between font-display text-3xl tracking-tight text-slate-900 py-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        @click="mobileMenuOpen = false"
      >
        <span>{{ item.label }}</span>
        <ArrowUpRight v-if="isActive(item)" class="w-6 h-6 text-blue-600" />
      </NuxtLink>

      <div class="mt-6">
        <div v-for="panel in panels" :key="panel.key" class="mt-4 first:mt-0">
          <span class="mono-label text-slate-400 block mb-1">{{ panel.label }}</span>
          <template v-if="panel.items.length">
            <a
              v-for="item in panel.items"
              :key="item.url"
              :href="item.url"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-3 py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
              @click="mobileMenuOpen = false"
            >
              <img v-if="item.icon" :src="item.icon" alt="" class="w-10 h-10 rounded-xl shrink-0" width="40" height="40" loading="lazy" decoding="async" />
              <span class="flex flex-wrap items-center gap-2 font-display font-medium text-lg tracking-tight text-slate-900">
                {{ item.name }}
                <span
                  class="rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none"
                  :class="isPublished(item) ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'"
                >
                  {{ isPublished(item) ? t('catalog.published') : t('catalog.unpublished') }}
                </span>
              </span>
              <ArrowUpRight class="w-4 h-4 text-slate-400 ml-auto shrink-0" />
            </a>
          </template>
          <a
            v-else
            :href="FALLBACK_ITEM.url"
            target="_blank"
            rel="noopener"
            class="flex items-center gap-3 py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
            @click="mobileMenuOpen = false"
          >
            <span class="font-display font-medium text-lg tracking-tight text-slate-900">{{ FALLBACK_ITEM.name }}</span>
            <ArrowUpRight class="w-4 h-4 text-slate-400 ml-auto" />
          </a>
        </div>
      </div>

      <div class="mt-auto flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <button
            v-for="code in langCodes"
            :key="code"
            @click="setLang(code)"
            :aria-pressed="locale === code"
            class="text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            :class="locale === code ? 'text-slate-900' : 'text-slate-400 hover:text-slate-900'"
          >
            {{ code }}
          </button>
        </div>
        <a
          :href="PLAY_STORE_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 h-11 px-5 rounded-full bg-slate-900 text-white text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <span>{{ t('nav.getApp') }}</span>
          <ArrowUpRight class="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-vue-next'
import { PLAY_STORE_URL } from '~/utils/site'

const route = useRoute()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()

const mobileMenuOpen = ref(false)
const langCodes = ['en', 'id'] as const
const langCookie = useCookie('vela-lang', { maxAge: 60 * 60 * 24 * 365, path: '/', sameSite: 'lax' })

function setLang(code: (typeof langCodes)[number]) {
  // Halaman konten kini statis (tanpa set-cookie dari server), jadi preferensi
  // bahasa ditulis sendiri saat toggle.
  langCookie.value = code
  navigateTo(switchLocalePath(code))
}

interface CatalogItem {
  name: string
  url: string
  icon: string
  description?: Partial<Record<'en' | 'id', string>>
  published?: boolean
  playUrl?: string
}

interface Catalog {
  apps: CatalogItem[]
  games: CatalogItem[]
}

const catalog = ref<Catalog>({ apps: [], games: [] })
const FALLBACK_ITEM: CatalogItem = { name: 'Ngambeg Cyber Media', url: 'https://www.ngambeg.com', icon: '' }

function isValidItem(v: unknown): v is CatalogItem {
  if (!v || typeof v !== 'object') return false
  const item = v as CatalogItem
  if (typeof item.name !== 'string' || !item.name || typeof item.url !== 'string' || !item.url) return false
  try {
    return new URL(item.url).hostname !== 'vela.ngambeg.com'
  } catch {
    return false
  }
}

let catalogPromise: Promise<Catalog> | null = null
function loadCatalog(): Promise<Catalog> {
  catalogPromise ??= (async () => {
    try {
      const res = await fetch('https://www.ngambeg.com/catalog.json')
      if (!res.ok) throw new Error(String(res.status))
      const data = (await res.json()) as Partial<Catalog>
      return {
        apps: Array.isArray(data.apps) ? data.apps.filter(isValidItem) : [],
        games: Array.isArray(data.games) ? data.games.filter(isValidItem) : [],
      }
    } catch {
      return { apps: [], games: [] }
    }
  })()
  return catalogPromise
}

const panels = computed(() => [
  { key: 'apps' as const, label: t('nav.apps'), items: catalog.value.apps },
  { key: 'games' as const, label: t('nav.games'), items: catalog.value.games },
])

function desc(item: CatalogItem) {
  return item.description?.[locale.value as 'en' | 'id'] || item.description?.en || ''
}

function isPublished(item: CatalogItem) {
  return Boolean(item.published || item.playUrl)
}

// Mega panels close on outside click and Escape; both listeners stay scoped to them.
const openPanel = ref<'apps' | 'games' | null>(null)
const navRoot = ref<HTMLElement | null>(null)

function togglePanel(key: 'apps' | 'games') {
  openPanel.value = openPanel.value === key ? null : key
}

function onPointerDown(e: PointerEvent) {
  if (openPanel.value && !navRoot.value?.contains(e.target as Node)) openPanel.value = null
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') openPanel.value = null
}

onMounted(() => {
  void loadCatalog().then((c) => {
    catalog.value = c
  })
  document.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  window.removeEventListener('keydown', onKeydown)
})

const navItems = computed(() => [{ label: t('nav.features'), path: '/#features' }])

function isActive(item: { path: string }) {
  if (item.path.includes('#')) return route.path === localePath('/') && route.hash === item.path.slice(1)
  return route.path === localePath(item.path)
}
</script>
