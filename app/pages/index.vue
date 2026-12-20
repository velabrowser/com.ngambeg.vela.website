<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { Check, X, Plus } from 'lucide-vue-next'
import GooglePlayButton from '~/components/GooglePlayButton.vue'
import BrowserWindowOrnament from '~/components/BrowserWindowOrnament.vue'
import CompassRingOrnament from '~/components/CompassRingOrnament.vue'

const { t } = useI18n()
usePageSeo('home')

/* ---- data ---------------------------------------------------------------- */

const shots = [
  '/screenshots/01-home.webp',
  '/screenshots/02-hub.webp',
  '/screenshots/03-privacy-secure-dns.webp',
  '/screenshots/04-secure-dns.webp',
  '/screenshots/05-content-blocking.webp',
  '/screenshots/06-settings.webp',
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

const rest = computed(() => [
  { ill: '/illustrations/06-reader.svg', title: t('home.more.reader.title'), body: t('home.more.reader.body') },
  { ill: '/illustrations/07-translate.svg', title: t('home.more.translate.title'), body: t('home.more.translate.body') },
  { ill: '/illustrations/10-torrent.svg', title: t('home.more.torrents.title'), body: t('home.more.torrents.body') },
  { ill: '/illustrations/08-autofill.svg', title: t('home.more.autofill.title'), body: t('home.more.autofill.body') },
  { ill: '/illustrations/12-qr.svg', title: t('home.more.qr.title'), body: t('home.more.qr.body') },
  { ill: '/illustrations/01-hero.svg', title: t('home.more.misc.title'), body: t('home.more.misc.body') },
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
  { q: t('home.faq.5.q'), a: t('home.faq.5.a') },
])

/* ---- behaviour ----------------------------------------------------------- */

const openFaq = ref(-1)
function toggleFaq(i: number) {
  openFaq.value = openFaq.value === i ? -1 : i
}

// Alternating panel tints, Dia style: blue, lavender, cyan.
const TINTS = [
  'radial-gradient(120% 90% at 20% 0%, #dbeafe 0%, #eff4ff 60%, #e0f2fe 100%)',
  'radial-gradient(120% 90% at 50% 0%, #e0e7ff 0%, #eef2ff 60%, #e0f2fe 100%)',
  'radial-gradient(120% 90% at 80% 0%, #cffafe 0%, #ecfeff 60%, #f0f9ff 100%)',
]

const slides = computed(() =>
  [
    { img: shots[0], title: t('home.more.quickaccess.title'), body: t('home.more.quickaccess.body') },
    { img: shots[1], title: t('home.slide.hub.title'), body: t('home.slide.hub.body') },
    { img: shots[2], title: t('home.slide.privacy.title'), body: t('home.slide.privacy.body') },
    { img: shots[3], title: t('home.row.dns.title'), body: t('home.row.dns.body') },
    { img: shots[4], title: t('home.row.blocking.title'), body: t('home.row.blocking.body') },
    { img: shots[5], title: t('home.slide.settings.title'), body: t('home.slide.settings.body') },
  ].map((row, i) => ({ ...row, bg: TINTS[i % TINTS.length]! })),
)

// Which panel is in view drives the sticky index on the left.
const activeRow = ref(0)
const panelEls = ref<HTMLElement[]>([])
let io: IntersectionObserver | null = null

function scrollToRow(i: number) {
  panelEls.value[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

let revealIo: IntersectionObserver | null = null

onMounted(() => {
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
    <!-- 1. Hero: white, left copy, phone collage on the right -->
    <section class="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      <div
        aria-hidden="true"
        class="absolute right-[-10%] top-[-10%] w-[640px] h-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.16),transparent)] pointer-events-none"
      />
      <BrowserWindowOrnament
        class="absolute top-24 right-5 sm:right-8 w-20 sm:w-24 text-vela-blue opacity-45 pointer-events-none hidden sm:block"
      />

      <div class="relative max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-6">
          <span class="mono-label text-slate-400 block">{{ t('home.hero.eyebrow') }}</span>

          <h1 class="mt-5 font-display font-semibold text-[42px] sm:text-6xl lg:text-[56px] xl:text-[64px] leading-[1.02] tracking-tight text-slate-900">
            {{ t('home.hero.title.a') }}
            <span class="text-gradient">{{ t('home.hero.title.b') }}</span>
          </h1>
          <p class="mt-6 text-base sm:text-lg text-slate-500 max-w-xl leading-relaxed">
            {{ t('home.hero.body') }}
          </p>

          <div class="mt-9 flex flex-col items-start gap-5">
            <GooglePlayButton />
            <ul class="flex flex-wrap gap-x-6 gap-y-1.5 text-sm font-medium text-slate-500">
              <li v-for="n in 4" :key="n" class="inline-flex items-center gap-1.5">
                <Check class="w-3.5 h-3.5 text-blue-600" />
                {{ t(`home.facts.${n}`) }}
              </li>
            </ul>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="relative h-[400px] sm:h-[560px]">
            <div class="phone absolute left-0 sm:left-2 top-10 rotate-[-8deg] shadow-float">
              <img
                src="/screenshots/05-content-blocking.webp"
                alt=""
                aria-hidden="true"
                class="h-[300px] sm:h-[420px] w-auto rounded-[30px]"
                width="720"
                height="1280"
                loading="lazy"
                draggable="false"
              />
            </div>
            <div class="phone absolute right-0 sm:right-2 top-10 rotate-[8deg] shadow-float">
              <img
                src="/screenshots/04-secure-dns.webp"
                alt=""
                aria-hidden="true"
                class="h-[300px] sm:h-[420px] w-auto rounded-[30px]"
                width="720"
                height="1280"
                loading="lazy"
                draggable="false"
              />
            </div>
            <div class="phone absolute left-1/2 -translate-x-1/2 top-0 z-10 shadow-float">
              <img
                src="/screenshots/01-home.webp"
                :alt="t('home.shots.title')"
                class="h-[360px] sm:h-[520px] w-auto rounded-[30px]"
                width="720"
                height="1280"
                loading="eager"
                fetchpriority="high"
                draggable="false"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Feature story: sticky numbered index left, tinted panels right, scroll-spy -->
    <section id="features" class="section relative overflow-x-clip max-w-6xl mx-auto px-5 sm:px-8">
      <CompassRingOrnament
        class="absolute top-6 right-5 sm:right-8 w-20 sm:w-24 text-vela-blue opacity-45 pointer-events-none hidden sm:block"
      />
      <div class="relative mb-12 sm:mb-16">
        <span class="mono-label text-slate-400 block mb-3">01</span>
        <h2 class="reveal font-display font-semibold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-slate-900 max-w-3xl">
          {{ t('home.rows.title') }}
        </h2>
        <p class="mt-4 text-slate-500 text-sm sm:text-base max-w-xl">{{ t('home.rows.sub') }}</p>
      </div>

      <div class="relative grid grid-cols-1 lg:grid-cols-12 gap-x-10">
        <div class="hidden lg:block lg:col-span-4">
          <div class="sticky top-28">
            <nav class="flex flex-col" aria-label="Features">
              <button
                v-for="(row, i) in slides"
                :key="row.title"
                type="button"
                class="relative text-left pl-6 pr-4 py-4 rounded-2xl transition-all duration-300 cursor-pointer"
                :class="activeRow === i ? 'bg-white/70 shadow-soft' : 'hover:bg-white/50'"
                @click="scrollToRow(i)"
              >
                <span
                  class="absolute left-0 top-[22%] bottom-[22%] w-[3px] rounded-full transition-all duration-300"
                  :class="activeRow === i ? 'bg-brand-gradient' : 'bg-slate-900/10'"
                />
                <span class="mono-label block mb-1.5 transition-colors" :class="activeRow === i ? 'text-slate-900' : 'text-slate-400'">
                  0{{ i + 1 }}
                </span>
                <span
                  class="block font-display font-medium text-lg leading-snug tracking-tight transition-colors"
                  :class="activeRow === i ? 'text-slate-900' : 'text-slate-400'"
                >
                  {{ row.title }}
                </span>
                <div class="grid transition-all duration-300" :class="activeRow === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'">
                  <div class="min-h-0 overflow-hidden">
                    <p class="pt-2 text-sm leading-relaxed text-slate-500 max-w-[30ch]">{{ row.body }}</p>
                  </div>
                </div>
              </button>
            </nav>
          </div>
        </div>

        <div class="lg:col-span-8 flex flex-col gap-6 lg:gap-10">
          <div
            v-for="(row, i) in slides"
            :key="row.title"
            :ref="(el) => { if (el) panelEls[i] = el as HTMLElement }"
            :data-index="i"
            class="reveal min-h-[70vh] flex items-center"
          >
            <div class="w-full">
              <div
                class="rounded-[32px] overflow-hidden shadow-soft px-6 sm:px-10 py-10 sm:py-14 flex justify-center"
                :style="{ background: row.bg }"
              >
                <img
                  :src="row.img"
                  :alt="row.title"
                  class="h-[420px] sm:h-[560px] w-auto rounded-[24px] shadow-float"
                  width="720"
                  height="1280"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="lg:hidden px-1 mt-6">
                <span class="mono-label text-slate-500 block mb-2">0{{ i + 1 }}</span>
                <h3 class="font-display font-medium text-xl tracking-tight mb-2">{{ row.title }}</h3>
                <p class="text-sm leading-relaxed text-slate-500 max-w-[40ch]">{{ row.body }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Bento: pill label, one line of copy, illustration fading into the edge -->
    <section class="section relative overflow-x-clip max-w-6xl mx-auto px-5 sm:px-8">
      <BrowserWindowOrnament
        class="absolute top-6 right-5 sm:right-8 w-20 sm:w-24 text-vela-blue opacity-45 pointer-events-none hidden sm:block"
      />
      <div class="relative mb-12 sm:mb-16">
        <span class="mono-label text-slate-400 block mb-3">02</span>
        <h2 class="reveal font-display font-semibold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-slate-900 max-w-3xl">
          {{ t('home.more.title') }}
        </h2>
        <p class="mt-4 text-slate-500 text-sm sm:text-base max-w-xl">{{ t('home.more.sub') }}</p>
      </div>

      <div class="relative grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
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
            <img :src="card.ill" alt="" class="mx-auto w-56 sm:w-72" width="240" height="240" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>

      <div class="relative mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        <div
          v-for="item in rest"
          :key="item.title"
          class="reveal card overflow-hidden flex flex-col min-h-[280px]"
        >
          <div class="p-6 sm:p-7 flex flex-col gap-3 shrink-0">
            <span class="mono-label -ml-1 w-fit rounded-full bg-slate-900/[0.04] px-3 py-1 text-slate-600">
              {{ item.title }}
            </span>
            <p class="text-sm leading-relaxed text-slate-500">{{ item.body }}</p>
          </div>
          <div class="mt-auto px-6 pt-2 fade-bottom">
            <img :src="item.ill" alt="" class="mx-auto w-36 sm:w-44" width="240" height="240" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Comparison -->
    <section class="section relative overflow-x-clip max-w-4xl mx-auto px-5 sm:px-8">
      <CompassRingOrnament
        class="absolute top-6 right-5 sm:right-8 w-20 sm:w-24 text-vela-blue opacity-45 pointer-events-none hidden sm:block"
      />
      <div class="relative mb-10 sm:mb-14">
        <span class="mono-label text-slate-400 block mb-3">03</span>
        <h2 class="reveal font-display font-semibold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-slate-900 max-w-3xl">
          {{ t('home.compare.title') }}
        </h2>
      </div>
      <div class="reveal relative overflow-x-auto">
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

    <!-- 5. Steps -->
    <section class="section relative overflow-x-clip max-w-6xl mx-auto px-5 sm:px-8">
      <BrowserWindowOrnament
        class="absolute top-6 right-5 sm:right-8 w-20 sm:w-24 text-vela-blue opacity-45 pointer-events-none hidden sm:block"
      />
      <div class="relative mb-12 sm:mb-16">
        <span class="mono-label text-slate-400 block mb-3">04</span>
        <h2 class="reveal font-display font-semibold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-slate-900 max-w-3xl">
          {{ t('home.steps.title') }}
        </h2>
      </div>
      <ol class="relative grid grid-cols-1 sm:grid-cols-3 gap-5">
        <li v-for="(step, i) in steps" :key="i" class="reveal card p-8 sm:p-10">
          <span class="outline-number font-display font-semibold text-[64px] leading-none block mb-6">0{{ i + 1 }}</span>
          <h3 class="font-display font-medium text-2xl tracking-tight mb-3">{{ step.title }}</h3>
          <p class="text-slate-500 leading-relaxed">{{ step.body }}</p>
        </li>
      </ol>
    </section>

    <!-- 6. Tablet -->
    <section class="section relative overflow-x-clip max-w-6xl mx-auto px-5 sm:px-8">
      <CompassRingOrnament
        class="absolute top-6 right-5 sm:right-8 w-20 sm:w-24 text-vela-blue opacity-45 pointer-events-none hidden sm:block"
      />
      <div class="relative grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div class="lg:col-span-5">
          <span class="mono-label text-slate-400 block mb-3">05</span>
          <h2 class="reveal font-display font-semibold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-slate-900">
            {{ t('home.tablet.title') }}
          </h2>
          <p class="mt-4 text-slate-500 text-sm sm:text-base max-w-xl leading-relaxed">
            {{ t('home.tablet.body') }}
          </p>
        </div>

        <div class="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6">
          <div class="phone rounded-[24px] shadow-float">
            <img
              src="/screenshots/tablet/01-home.webp"
              alt=""
              class="block w-full rounded-[24px]"
              width="800"
              height="1280"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </div>
          <div class="phone rounded-[24px] shadow-float">
            <img
              src="/screenshots/tablet/02-hub.webp"
              alt=""
              class="block w-full rounded-[24px]"
              width="800"
              height="1280"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 7. Network note + FAQ -->
    <section id="faq" class="section relative overflow-x-clip max-w-3xl mx-auto px-5 sm:px-8">
      <BrowserWindowOrnament
        class="absolute top-6 right-5 sm:right-8 w-20 sm:w-24 text-vela-blue opacity-45 pointer-events-none hidden sm:block"
      />
      <div class="relative mb-12 sm:mb-16">
        <span class="mono-label text-slate-400 block mb-3">06</span>
        <h2 class="reveal font-display font-semibold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-slate-900 max-w-3xl">
          {{ t('home.network.title') }}
        </h2>
        <p class="mt-4 text-slate-500 text-sm sm:text-base max-w-xl leading-relaxed">{{ t('home.network.body') }}</p>
        <p class="mt-3 text-slate-500 text-sm sm:text-base max-w-xl leading-relaxed">{{ t('home.network.note') }}</p>
      </div>

      <h3 class="sr-only">{{ t('home.faq.title') }}</h3>
      <div class="reveal relative space-y-2">
        <div
          v-for="(faq, i) in faqs"
          :key="i"
          class="rounded-2xl bg-slate-50 transition-shadow duration-300"
          :class="openFaq === i ? 'bg-white shadow-soft' : ''"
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

    <!-- 7. CTA: brand wash panel, closing the page -->
    <section class="section relative overflow-x-clip bg-brand-gradient text-white text-center px-6">
      <CompassRingOrnament
        class="absolute top-6 right-5 sm:right-8 w-20 sm:w-24 text-white opacity-60 pointer-events-none hidden sm:block"
      />
      <div class="reveal relative max-w-2xl mx-auto">
        <h2 class="font-display font-semibold text-4xl sm:text-6xl leading-[1.05] tracking-tight">
          {{ t('home.cta.title') }}
        </h2>
        <p class="mt-5 text-sm sm:text-base text-white/85 leading-relaxed">
          {{ t('home.cta.body') }}
        </p>
        <div class="mt-9 flex justify-center">
          <GooglePlayButton light />
        </div>
      </div>
    </section>
  </div>
</template>
