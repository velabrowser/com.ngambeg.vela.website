<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import type { Component } from 'vue'
import {
  BookOpen,
  Languages,
  Keyboard,
  QrCode,
  Magnet,
  LayoutGrid,
  Check,
  X,
  Plus,
} from 'lucide-vue-next'
import GooglePlayButton from '../components/GooglePlayButton.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()

/* ---- data ---------------------------------------------------------------- */

const shots = [
  '/screenshots/01-home.webp',
  '/screenshots/02-hub.webp',
  '/screenshots/03-privacy-secure-dns.webp',
  '/screenshots/04-secure-dns.webp',
  '/screenshots/05-content-blocking.webp',
  '/screenshots/06-settings.webp',
]

// Numbered feature story: sticky index on the left, tall panels on the right.
const rows = [
  { img: shots[4], title: 'home.row.blocking.title', body: 'home.row.blocking.body' },
  { img: shots[3], title: 'home.row.dns.title', body: 'home.row.dns.body' },
  { img: shots[2], title: 'home.row.private.title', body: 'home.row.private.body' },
]

// Bento cards: pill label, one paragraph, illustration fading into the bottom edge.
const bento = computed(() => [
  {
    span: 'md:col-span-6',
    ill: '/illustrations/05-quickaccess.svg',
    title: t('home.more.quickaccess.title'),
    body: t('home.more.quickaccess.body'),
  },
  {
    span: 'md:col-span-6',
    ill: '/illustrations/09-downloads.svg',
    title: t('home.more.downloads.title'),
    body: t('home.more.downloads.body'),
  },
  {
    span: 'md:col-span-7',
    ill: '/illustrations/13-theme.svg',
    title: t('home.more.theme.title'),
    body: t('home.more.theme.body'),
  },
  {
    span: 'md:col-span-5',
    ill: '/illustrations/11-addons.svg',
    title: t('home.more.addons.title'),
    body: t('home.more.addons.body'),
  },
])

const rest = computed<Array<{ icon: Component; title: string; body: string }>>(() => [
  { icon: BookOpen, title: t('home.more.reader.title'), body: t('home.more.reader.body') },
  { icon: Languages, title: t('home.more.translate.title'), body: t('home.more.translate.body') },
  { icon: Magnet, title: t('home.more.torrents.title'), body: t('home.more.torrents.body') },
  { icon: Keyboard, title: t('home.more.autofill.title'), body: t('home.more.autofill.body') },
  { icon: QrCode, title: t('home.more.qr.title'), body: t('home.more.qr.body') },
  { icon: LayoutGrid, title: t('home.more.misc.title'), body: t('home.more.misc.body') },
])

const compare = computed(() => [
  { us: t('home.compare.r1.us'), them: t('home.compare.r1.them') },
  { us: t('home.compare.r2.us'), them: t('home.compare.r2.them') },
  { us: t('home.compare.r3.us'), them: t('home.compare.r3.them') },
  { us: t('home.compare.r4.us'), them: t('home.compare.r4.them') },
])

const steps = computed(() => [
  { title: t('home.steps.1.title'), body: t('home.steps.1.body') },
  { title: t('home.steps.2.title'), body: t('home.steps.2.body') },
  { title: t('home.steps.3.title'), body: t('home.steps.3.body') },
])

const faqs = computed(() => [
  { q: t('home.faq.1.q'), a: t('home.faq.1.a') },
  { q: t('home.faq.2.q'), a: t('home.faq.2.a') },
  { q: t('home.faq.3.q'), a: t('home.faq.3.a') },
  { q: t('home.faq.4.q'), a: t('home.faq.4.a') },
])

/* ---- behaviour ----------------------------------------------------------- */

const openFaq = ref(-1)
function toggleFaq(i: number) {
  openFaq.value = openFaq.value === i ? -1 : i
}

const activeRow = ref(0)
const panelEls = ref<HTMLElement[]>([])
let io: IntersectionObserver | null = null
let revealIo: IntersectionObserver | null = null

function scrollToRow(i: number) {
  panelEls.value[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

// Screenshot rail: progress thumb follows scroll; mouse drags the track (touch scrolls natively).
const rail = ref<HTMLElement | null>(null)
const railProgress = ref(0)
let dragging = false
let dragX = 0
let dragLeft = 0

function onRailScroll() {
  const el = rail.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  railProgress.value = max > 0 ? el.scrollLeft / max : 1
}

function dragStart(e: PointerEvent) {
  const el = rail.value
  if (!el || e.pointerType !== 'mouse') return
  dragging = true
  dragX = e.clientX
  dragLeft = el.scrollLeft
  el.setPointerCapture(e.pointerId)
  el.classList.add('rail-drag') // snap off while dragging, back on at release
}

function dragMove(e: PointerEvent) {
  if (dragging && rail.value) rail.value.scrollLeft = dragLeft - (e.clientX - dragX)
}

function dragEnd(e: PointerEvent) {
  if (!dragging || !rail.value) return
  dragging = false
  rail.value.classList.remove('rail-drag')
  rail.value.releasePointerCapture(e.pointerId)
}

onMounted(() => {
  onRailScroll()

  // Which story panel is in view drives the sticky index on the left.
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) activeRow.value = Number((e.target as HTMLElement).dataset.index)
      }
    },
    { rootMargin: '-45% 0px -45% 0px' },
  )
  panelEls.value.forEach((el) => el && io!.observe(el))

  revealIo = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          revealIo!.unobserve(e.target)
        }
      }
    },
    { threshold: 0.12 },
  )
  document.querySelectorAll('.reveal').forEach((el) => revealIo!.observe(el))
})

onBeforeUnmount(() => {
  io?.disconnect()
  revealIo?.disconnect()
})
</script>

<template>
  <div>
    <!-- 1. Hero: full-bleed brand wash, white type, screenshot card crossing the edge -->
    <section
      class="relative overflow-hidden min-h-screen pt-32 sm:pt-40 bg-[linear-gradient(135deg,#2563EB_0%,#1d8fe0_55%,#22D3EE_100%)] text-white"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(255,255,255,0.22),transparent_70%)]"
      />

      <div class="relative max-w-4xl mx-auto px-6 text-center">
        <span
          class="inline-flex items-center gap-2 h-8 px-3.5 rounded-full bg-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] text-xs font-semibold tracking-wide backdrop-blur"
        >
          <img src="/vela_logo.png" alt="" class="w-4 h-4 rounded" />
          {{ t('home.hero.eyebrow') }}
        </span>

        <h1 class="mt-7 font-display font-semibold text-3xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-balance">
          {{ t('home.hero.title') }}
        </h1>
        <p class="mt-5 text-base sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
          {{ t('home.hero.body') }}
        </p>

        <div class="mt-9 flex flex-col items-center gap-4">
          <GooglePlayButton />
          <ul class="flex flex-wrap justify-center gap-x-6 gap-y-1.5 text-xs sm:text-sm font-medium text-white/75">
            <li v-for="n in 4" :key="n" class="inline-flex items-center gap-1.5">
              <Check class="w-3.5 h-3.5 text-white/80" />
              {{ t(`home.facts.${n}`) }}
            </li>
          </ul>
        </div>
      </div>

      <div class="relative max-w-5xl mx-auto px-4 sm:px-6 mt-14 sm:mt-20 -mb-24 sm:-mb-32">
        <div
          class="reveal w-fit mx-auto rounded-4 sm:rounded-[28px] bg-white p-2 sm:p-3 shadow-[0_2px_4px_rgba(0,0,0,0.06),0_30px_80px_-20px_rgba(11,18,32,0.45)]"
        >
          <div class="flex items-center justify-center">
            <img
              src="/screenshots/05-content-blocking.webp"
              alt=""
              aria-hidden="true"
              class="hidden sm:block h-[420px] w-auto rounded-3xl -mr-14 shadow-float"
              width="720"
              height="1280"
              loading="eager"
            />
            <img
              src="/screenshots/01-home.webp"
              :alt="t('home.shots.title')"
              class="relative z-10 h-[300px] sm:h-[560px] w-auto rounded-3xl"
              width="720"
              height="1280"
              loading="eager"
            />
            <img
              src="/screenshots/04-secure-dns.webp"
              alt=""
              aria-hidden="true"
              class="hidden sm:block h-[420px] w-auto rounded-3xl -ml-14 shadow-float"
              width="720"
              height="1280"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Numbered story: sticky index left, big panels right -->
    <section id="features" class="max-w-6xl mx-auto px-4 sm:px-6 mt-40 sm:mt-52">
      <div class="text-center px-4 mb-14 sm:mb-20">
        <h2 class="reveal font-display font-semibold text-3xl sm:text-4xl leading-tight tracking-tight text-balance max-w-2xl mx-auto">
          {{ t('home.rows.title') }}
        </h2>
        <p class="mt-3 text-slate-500 text-sm sm:text-base">{{ t('home.rows.sub') }}</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-x-10">
        <div class="hidden lg:block lg:col-span-4">
          <div class="sticky top-28">
            <nav class="flex flex-col" aria-label="Features">
              <button
                v-for="(row, i) in rows"
                :key="row.title"
                type="button"
                class="relative text-left px-6 py-5 rounded-2xl transition-all duration-300 cursor-pointer"
                :class="activeRow === i ? 'bg-slate-900/[0.05]' : 'hover:bg-slate-900/[0.03]'"
                @click="scrollToRow(i)"
              >
                <span
                  class="absolute left-0 top-[16%] bottom-[16%] w-[3px] rounded-full transition-all duration-300"
                  :class="activeRow === i ? 'bg-brand-gradient' : 'bg-slate-900/10'"
                />
                <span class="mono-label block mb-2 transition-colors" :class="activeRow === i ? 'text-slate-900' : 'text-slate-400'">
                  0{{ i + 1 }}
                </span>
                <span
                  class="block font-display font-medium text-xl leading-snug tracking-tight transition-colors"
                  :class="activeRow === i ? 'text-slate-900' : 'text-slate-400'"
                >
                  {{ t(row.title) }}
                </span>
                <div class="grid transition-all duration-300" :class="activeRow === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'">
                  <div class="min-h-0 overflow-hidden">
                    <p class="pt-3 text-sm leading-relaxed text-slate-500 max-w-[32ch]">{{ t(row.body) }}</p>
                  </div>
                </div>
              </button>
            </nav>
          </div>
        </div>

        <div class="lg:col-span-8 flex flex-col gap-6 lg:gap-10">
          <div
            v-for="(row, i) in rows"
            :key="row.title"
            :ref="(el) => { if (el) panelEls[i] = el as HTMLElement }"
            :data-index="i"
            class="reveal min-h-[60vh] flex items-start"
          >
            <div class="w-full">
              <div
                class="rounded-4 lg:rounded-6 overflow-hidden bg-[radial-gradient(120%_90%_at_20%_0%,#eff6ff_0%,#ffffff_55%,#ecfeff_100%)] shadow-soft px-6 sm:px-10 py-10 sm:py-14 flex justify-center"
              >
                <img
                  :src="row.img"
                  :alt="t(row.title)"
                  class="h-[480px] sm:h-[600px] w-auto rounded-[20px] shadow-float"
                  width="720"
                  height="1280"
                  loading="lazy"
                />
              </div>
              <div class="lg:hidden px-1 mt-6">
                <span class="mono-label text-slate-500 block mb-2">0{{ i + 1 }}</span>
                <h3 class="font-display font-medium text-xl tracking-tight mb-2">{{ t(row.title) }}</h3>
                <p class="text-sm leading-relaxed text-slate-500 max-w-[40ch]">{{ t(row.body) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Bento: label pill, one line of copy, illustration fading into the edge -->
    <section class="section max-w-6xl mx-auto px-4 sm:px-6">
      <h2 class="sr-only">{{ t('home.more.title') }}</h2>
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        <div
          v-for="card in bento"
          :key="card.title"
          class="reveal card overflow-hidden flex flex-col min-h-[300px] sm:min-h-[340px]"
          :class="card.span"
        >
          <div class="p-7 sm:p-9 flex flex-col gap-4 shrink-0">
            <span class="mono-label -ml-1 w-fit rounded-full bg-slate-900/[0.04] px-3 py-1 text-slate-600">
              {{ card.title }}
            </span>
            <p class="text-base sm:text-lg leading-relaxed text-slate-500 max-w-[38ch]">{{ card.body }}</p>
          </div>
          <div class="mt-auto px-8 pt-2 fade-bottom">
            <img :src="card.ill" alt="" class="mx-auto w-56 sm:w-72" width="240" height="240" loading="lazy" />
          </div>
        </div>
      </div>

      <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
        <div v-for="item in rest" :key="item.title" class="reveal flex gap-4">
          <span class="w-10 h-10 shrink-0 rounded-full bg-slate-900/[0.06] text-slate-700 flex items-center justify-center">
            <component :is="item.icon" class="w-4.5 h-4.5" />
          </span>
          <div>
            <h3 class="font-semibold text-sm mb-0.5">{{ item.title }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed">{{ item.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Screenshot rail -->
    <section class="section">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 mb-8 text-center">
        <h2 class="font-display font-semibold text-3xl sm:text-4xl tracking-tight text-balance">{{ t('home.shots.title') }}</h2>
        <p class="mt-3 text-slate-500 text-sm sm:text-base">{{ t('home.shots.sub') }}</p>
      </div>
      <div
        ref="rail"
        class="reveal rail-fade overflow-x-auto snap-x snap-mandatory cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] pb-6"
        tabindex="0"
        :aria-label="t('home.shots.title')"
        @scroll="onRailScroll"
        @pointerdown="dragStart"
        @pointermove="dragMove"
        @pointerup="dragEnd"
        @pointercancel="dragEnd"
      >
        <div class="flex gap-4 sm:gap-5 w-max pl-[max(1.5rem,calc((100vw-72rem)/2))]">
          <div v-for="(shot, i) in shots" :key="shot" class="phone shrink-0 snap-center">
            <img
              :src="shot"
              :alt="`${t('home.shots.title')} ${i + 1}`"
              class="block h-[340px] sm:h-[440px] w-auto rounded-[30px]"
              width="720"
              height="1280"
              loading="lazy"
              draggable="false"
            />
          </div>
        </div>
      </div>

      <!-- Scroll progress: 25% thumb travelling the remaining 75%. -->
      <div aria-hidden="true" class="relative mx-auto mt-1 h-1 w-24 rounded-full bg-slate-900/10">
        <div
          class="absolute left-0 top-0 h-full w-1/4 rounded-full bg-brand-gradient transition-transform duration-150 ease-out"
          :style="{ transform: `translateX(${railProgress * 300}%)` }"
        />
      </div>
    </section>

    <!-- 5. Comparison -->
    <section class="section max-w-4xl mx-auto px-4 sm:px-6">
      <h2 class="reveal font-display font-semibold text-3xl sm:text-4xl leading-tight tracking-tight text-balance text-center max-w-2xl mx-auto mb-10 sm:mb-14">
        {{ t('home.compare.title') }}
      </h2>
      <div class="reveal overflow-x-auto">
        <table class="w-full text-sm sm:text-base min-w-[560px] border-separate border-spacing-y-2">
          <thead>
            <tr class="text-left">
              <th class="py-3 pr-4 font-display font-semibold text-blue-600 w-[55%]">{{ t('home.compare.us') }}</th>
              <th class="py-3 font-semibold text-slate-500">{{ t('home.compare.them') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in compare" :key="i">
              <td class="py-4 pr-4 pl-5 rounded-l-2xl bg-slate-900/[0.035]">
                <span class="inline-flex items-start gap-3">
                  <Check class="w-4 h-4 text-blue-600 mt-1 shrink-0" />
                  {{ row.us }}
                </span>
              </td>
              <td class="py-4 pr-5 rounded-r-2xl bg-slate-900/[0.035] text-slate-500">
                <span class="inline-flex items-start gap-3">
                  <X class="w-4 h-4 mt-1 shrink-0 text-slate-300" />
                  {{ row.them }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 6. Steps -->
    <section class="section max-w-6xl mx-auto px-4 sm:px-6">
      <h2 class="reveal font-display font-semibold text-3xl sm:text-4xl leading-tight tracking-tight text-balance text-center max-w-xl mx-auto mb-12 sm:mb-16">
        {{ t('home.steps.title') }}
      </h2>
      <ol class="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <li v-for="(step, i) in steps" :key="i" class="reveal card p-8 sm:p-10">
          <span
            class="inline-flex w-12 h-12 rounded-full bg-brand-gradient text-white font-display font-semibold items-center justify-center mb-6 shadow-lg shadow-blue-500/25"
          >
            0{{ i + 1 }}
          </span>
          <h3 class="font-display font-medium text-2xl tracking-tight mb-3">{{ step.title }}</h3>
          <p class="text-slate-500 leading-relaxed">{{ step.body }}</p>
        </li>
      </ol>
    </section>

    <!-- 7. Network note + FAQ -->
    <section id="faq" class="section max-w-3xl mx-auto px-4 sm:px-6">
      <div class="reveal text-center mb-12 sm:mb-16">
        <h2 class="font-display font-semibold text-2xl sm:text-3xl leading-tight tracking-tight text-balance mb-4">
          {{ t('home.network.title') }}
        </h2>
        <p class="text-slate-500 text-sm sm:text-base leading-relaxed">{{ t('home.network.body') }}</p>
        <p class="text-slate-500 text-sm sm:text-base leading-relaxed mt-3">{{ t('home.network.note') }}</p>
      </div>

      <h2 class="sr-only">{{ t('home.faq.title') }}</h2>
      <div class="reveal space-y-2">
        <div
          v-for="(faq, i) in faqs"
          :key="i"
          class="rounded-2xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_24px_-12px_rgba(0,0,0,0.12)] transition-shadow duration-300"
          :class="openFaq === i ? 'shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_40px_-14px_rgba(0,0,0,0.22)]' : ''"
        >
          <button
            class="w-full flex items-center justify-between gap-6 px-6 py-5 text-left font-display font-medium text-base sm:text-lg tracking-tight cursor-pointer"
            :aria-expanded="openFaq === i"
            @click="toggleFaq(i)"
          >
            {{ faq.q }}
            <Plus
              class="w-4 h-4 shrink-0 text-slate-400 transition-transform duration-300"
              :class="openFaq === i ? 'rotate-45' : ''"
            />
          </button>
          <div class="grid transition-all duration-300" :class="openFaq === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'">
            <div class="min-h-0 overflow-hidden">
              <p class="px-6 pb-5 text-slate-500 text-sm leading-relaxed max-w-[60ch]">{{ faq.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. CTA: brand wash again, closing the page the way it opened -->
    <section
      class="section relative overflow-hidden bg-[linear-gradient(135deg,#2563EB_0%,#1d8fe0_55%,#22D3EE_100%)] text-white"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_100%,rgba(255,255,255,0.18),transparent_70%)]"
      />
      <div class="relative max-w-3xl mx-auto px-6 text-center">
          <h2 class="reveal font-display font-semibold text-3xl sm:text-5xl leading-[1.08] tracking-tight text-balance">
            {{ t('home.cta.title') }}
          </h2>
          <p class="mt-5 text-sm sm:text-base text-white/85 max-w-xl mx-auto leading-relaxed">
            {{ t('home.cta.body') }}
          </p>
          <div class="mt-9 flex justify-center">
            <GooglePlayButton light />
          </div>
      </div>
    </section>
  </div>
</template>
