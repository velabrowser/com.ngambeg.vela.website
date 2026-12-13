<template>
  <header class="fixed top-0 inset-x-0 z-50 nav-blur">
    <nav class="max-w-6xl mx-auto h-16 lg:h-[72px] px-5 sm:px-8 flex items-center justify-between">
      <RouterLink
        :to="localizedPath('/')"
        class="flex items-center gap-2.5 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
        @click="mobileMenuOpen = false"
      >
        <img src="/vela_logo.png" alt="Vela Browser" class="w-8 h-8 rounded-lg" />
        <span class="font-display font-bold text-sm tracking-tight text-slate-900">
          {{ t('brand.name') }}
        </span>
      </RouterLink>

      <div class="hidden md:flex items-center gap-7">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="localizedPath(item.path)"
          class="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          :class="isActive(item) && 'text-slate-900'"
        >
          {{ item.label }}
        </RouterLink>

        <div ref="appsRef" class="relative">
          <button
            type="button"
            class="flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            :class="appsOpen && 'text-slate-900'"
            :aria-expanded="appsOpen"
            aria-haspopup="true"
            @click="appsOpen = !appsOpen"
          >
            {{ t('nav.apps') }}
            <ChevronDown class="w-3.5 h-3.5 transition-transform duration-200" :class="appsOpen && 'rotate-180'" />
          </button>

          <div
            v-if="appsOpen"
            class="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[340px] max-h-[70vh] overflow-y-auto rounded-2xl bg-white shadow-float p-2"
          >
            <template v-if="groups.length">
              <div v-for="group in groups" :key="group.label">
                <span class="mono-label block px-3 pt-2 pb-1 text-slate-400">{{ group.label }}</span>
                <a
                  v-for="item in group.items"
                  :key="item.url"
                  :href="item.url"
                  target="_blank"
                  rel="noopener"
                  class="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  @click="appsOpen = false"
                >
                  <img v-if="item.icon" :src="item.icon" alt="" class="w-9 h-9 rounded-xl shrink-0" width="36" height="36" loading="lazy" decoding="async" />
                  <span class="min-w-0">
                    <span class="flex items-center gap-1 font-semibold text-sm text-slate-900">
                      {{ item.name }}
                      <ArrowUpRight class="w-3 h-3 text-slate-400" />
                    </span>
                    <span v-if="desc(item)" class="block text-xs leading-relaxed text-slate-500 mt-0.5">{{ desc(item) }}</span>
                  </span>
                </a>
              </div>
            </template>
            <a
              v-else
              :href="FALLBACK_ITEM.url"
              target="_blank"
              rel="noopener"
              class="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              @click="appsOpen = false"
            >
              <span class="min-w-0">
                <span class="flex items-center gap-1 font-semibold text-sm text-slate-900">
                  {{ FALLBACK_ITEM.name }}
                  <ArrowUpRight class="w-3 h-3 text-slate-400" />
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-4">
        <div class="hidden sm:flex items-center gap-2">
          <button
            v-for="code in langCodes"
            :key="code"
            @click="setLang(code)"
            :aria-pressed="lang === code"
            class="text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            :class="lang === code ? 'text-slate-900' : 'text-slate-400 hover:text-slate-900'"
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
          @click="toggle()"
          class="sm:hidden text-xs font-bold uppercase tracking-wide text-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          aria-label="Toggle language"
        >
          {{ lang.toUpperCase() }}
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
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="localizedPath(item.path)"
        class="flex items-center justify-between font-display text-3xl tracking-tight text-slate-900 py-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        @click="mobileMenuOpen = false"
      >
        <span>{{ item.label }}</span>
        <ArrowUpRight v-if="isActive(item)" class="w-6 h-6 text-blue-600" />
      </RouterLink>

      <div class="mt-6">
        <template v-if="groups.length">
          <div v-for="group in groups" :key="group.label" class="mt-4 first:mt-0">
            <span class="mono-label text-slate-400 block mb-1">{{ group.label }}</span>
            <a
              v-for="item in group.items"
              :key="item.url"
              :href="item.url"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-3 py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
              @click="mobileMenuOpen = false"
            >
              <img v-if="item.icon" :src="item.icon" alt="" class="w-9 h-9 rounded-xl shrink-0" width="36" height="36" loading="lazy" decoding="async" />
              <span class="font-display font-medium text-lg tracking-tight text-slate-900">{{ item.name }}</span>
              <ArrowUpRight class="w-4 h-4 text-slate-400 ml-auto" />
            </a>
          </div>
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

      <div class="mt-auto flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <button
            v-for="code in langCodes"
            :key="code"
            @click="setLang(code)"
            :aria-pressed="lang === code"
            class="text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            :class="lang === code ? 'text-slate-900' : 'text-slate-400 hover:text-slate-900'"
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
import { useRoute } from 'vue-router'
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-vue-next'
import { useI18n, localizedPath, stripLocalePrefix, PLAY_STORE_URL, type Lang } from '../i18n'

const route = useRoute()
const { t, lang, setLang, toggle } = useI18n()

const mobileMenuOpen = ref(false)
const langCodes: Lang[] = ['en', 'id']

interface CatalogItem {
  name: string
  url: string
  icon: string
  description?: Partial<Record<Lang, string>>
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

const groups = computed(() =>
  [
    { label: t('nav.apps'), items: catalog.value.apps },
    { label: t('nav.games'), items: catalog.value.games },
  ].filter((g) => g.items.length > 0),
)

function desc(item: CatalogItem) {
  return item.description?.[lang.value] || item.description?.en || ''
}

// Dropdown closes on outside click and Escape; both listeners stay scoped to it.
const appsOpen = ref(false)
const appsRef = ref<HTMLElement | null>(null)

function onPointerDown(e: PointerEvent) {
  if (appsOpen.value && !appsRef.value?.contains(e.target as Node)) appsOpen.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') appsOpen.value = false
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
  if (item.path.includes('#')) return stripLocalePrefix(route.path) === '/' && route.hash === item.path.slice(1)
  return stripLocalePrefix(route.path) === stripLocalePrefix(item.path)
}
</script>
