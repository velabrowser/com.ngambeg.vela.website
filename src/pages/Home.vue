<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Component } from 'vue'
import {
  Shield,
  Lock,
  Route,
  EyeOff,
  LayoutGrid,
  BookOpen,
  Languages,
  Keyboard,
  HardDriveDownload,
  Magnet,
  Puzzle,
  QrCode,
  SunMoon,
  Play,
  Plus,
  Check,
  X,
} from 'lucide-vue-next'
import GooglePlayButton from '../components/GooglePlayButton.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()

const shots = [
  '/screenshots/01-home.webp',
  '/screenshots/02-hub.webp',
  '/screenshots/03-privacy-secure-dns.webp',
  '/screenshots/04-secure-dns.webp',
  '/screenshots/05-content-blocking.webp',
  '/screenshots/06-settings.webp',
]

const rows = [
  { img: '/illustrations/02-adblock.svg', title: 'home.row.blocking.title', body: 'home.row.blocking.body' },
  { img: '/illustrations/03-dns.svg', title: 'home.row.dns.title', body: 'home.row.dns.body' },
  { img: '/illustrations/04-private.svg', title: 'home.row.private.title', body: 'home.row.private.body' },
]

const more = computed(() => [
  { icon: LayoutGrid, img: '/illustrations/05-quickaccess.svg', title: t('home.more.quickaccess.title'), body: t('home.more.quickaccess.body') },
  { icon: BookOpen, img: '/illustrations/06-reader.svg', title: t('home.more.reader.title'), body: t('home.more.reader.body') },
  { icon: Languages, img: '/illustrations/07-translate.svg', title: t('home.more.translate.title'), body: t('home.more.translate.body') },
  { icon: Keyboard, img: '/illustrations/08-autofill.svg', title: t('home.more.autofill.title'), body: t('home.more.autofill.body') },
  { icon: HardDriveDownload, img: '/illustrations/09-downloads.svg', title: t('home.more.downloads.title'), body: t('home.more.downloads.body') },
  { icon: Magnet, img: '/illustrations/10-torrent.svg', title: t('home.more.torrents.title'), body: t('home.more.torrents.body') },
  { icon: Puzzle, img: '/illustrations/11-addons.svg', title: t('home.more.addons.title'), body: t('home.more.addons.body') },
  { icon: QrCode, img: '/illustrations/12-qr.svg', title: t('home.more.qr.title'), body: t('home.more.qr.body') },
  { icon: SunMoon, img: '/illustrations/13-theme.svg', title: t('home.more.theme.title'), body: t('home.more.theme.body') },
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

const openFaq = ref(-1)

function toggleFaq(i: number) {
  openFaq.value = openFaq.value === i ? -1 : i
}

// Reveal-on-scroll: add .is-in once when an element enters the viewport.
onMounted(() => {
  const els = document.querySelectorAll('.reveal')
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      }
    },
    { threshold: 0.15 },
  )
  els.forEach((el) => io.observe(el))
})
</script>

<template>
  <div>
    <!-- 1. Hero -->
    <section class="hero-glow pt-16 sm:pt-24 pb-10 text-center">
     <div class="max-w-5xl mx-auto px-4 sm:px-6">
      <h1 class="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold leading-[1.08] mb-5 text-gradient">
        {{ t('home.hero.title') }}
      </h1>
      <p class="text-base sm:text-lg text-vela-muted max-w-2xl mx-auto mb-8 leading-relaxed">
        {{ t('home.hero.body') }}
      </p>
      <div class="flex justify-center mb-4">
        <GooglePlayButton />
      </div>

      <div class="reveal gradient-border rounded-3xl border border-vela-line bg-white p-2 sm:p-3 shadow-xl shadow-slate-200/70 mt-10">
        <img
          src="/screenshots/01-home.webp"
          :alt="t('home.shots.title')"
          class="mx-auto h-[320px] sm:h-[480px] w-auto rounded-xl"
          width="720"
          height="1280"
          loading="eager"
        />
      </div>

      <ul class="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-6 text-sm font-semibold text-vela-muted">
        <li v-for="n in 4" :key="n" class="inline-flex items-center gap-1.5">
          <Check class="w-4 h-4 text-vela-blue" />
          {{ t(`home.facts.${n}`) }}
        </li>
      </ul>
     </div>
    </section>

    <!-- 2. Three feature rows: illustration alternating with text -->
    <section id="features" class="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <div class="max-w-xl mb-12">
        <h2 class="text-2xl sm:text-3xl font-display font-extrabold mb-2">{{ t('home.rows.title') }}</h2>
        <p class="text-vela-muted text-sm sm:text-base">{{ t('home.rows.sub') }}</p>
      </div>

      <div class="space-y-14">
        <div
          v-for="(row, i) in rows"
          :key="row.title"
          class="reveal grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 items-center"
        >
          <img
            :src="row.img"
            alt=""
            class="w-44 sm:w-56 mx-auto"
            :class="i % 2 === 1 ? 'sm:order-2' : ''"
            width="240"
            height="240"
            loading="lazy"
          />
          <div>
            <h3 class="text-lg sm:text-xl font-bold mb-2">{{ t(row.title) }}</h3>
            <p class="text-vela-muted text-sm sm:text-base leading-relaxed">{{ t(row.body) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Everything else: icon grid, no card borders -->
    <section class="max-w-5xl mx-auto px-4 sm:px-6 py-16 border-t border-vela-line">
      <div class="max-w-xl mb-10">
        <h2 class="text-2xl sm:text-3xl font-display font-extrabold mb-2">{{ t('home.more.title') }}</h2>
        <p class="text-vela-muted text-sm sm:text-base">{{ t('home.more.sub') }}</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
        <div v-for="item in more" :key="item.title" class="reveal flex gap-4">
          <span
            class="w-11 h-11 shrink-0 rounded-xl bg-white border border-vela-line text-vela-blue flex items-center justify-center transition-colors hover:border-vela-cyan"
          >
            <component :is="item.icon" class="w-5 h-5" />
          </span>
          <div>
            <h3 class="font-bold text-sm sm:text-base mb-1">{{ item.title }}</h3>
            <p class="text-vela-muted text-sm leading-relaxed">{{ item.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Screenshot rail -->
    <section class="py-16 border-t border-vela-line">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 mb-8">
        <h2 class="text-2xl sm:text-3xl font-display font-extrabold mb-2">{{ t('home.shots.title') }}</h2>
        <p class="text-vela-muted text-sm sm:text-base">{{ t('home.shots.sub') }}</p>
      </div>
      <div class="reveal overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 pb-4">
        <div class="flex gap-4 w-max mx-auto">
          <img
            v-for="(shot, i) in shots"
            :key="shot"
            :src="shot"
            :alt="`${t('home.shots.title')} ${i + 1}`"
            class="h-[360px] sm:h-[480px] w-auto rounded-xl border border-vela-line snap-center"
            width="720"
            height="1280"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <!-- 5. Comparison -->
    <section class="max-w-5xl mx-auto px-4 sm:px-6 py-16 border-t border-vela-line">
      <div class="reveal grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-8 items-center mb-10">
        <h2 class="text-2xl sm:text-3xl font-display font-extrabold">{{ t('home.compare.title') }}</h2>
        <img src="/illustrations/14-compare.svg" alt="" class="w-32 sm:w-40 justify-self-center sm:justify-self-end" width="240" height="240" loading="lazy" />
      </div>

      <div class="reveal overflow-x-auto">
        <table class="w-full text-sm sm:text-base min-w-[560px]">
          <thead>
            <tr class="text-left">
              <th class="py-3 pr-4 font-extrabold text-vela-blue">{{ t('home.compare.us') }}</th>
              <th class="py-3 font-bold text-vela-muted">{{ t('home.compare.them') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in compare" :key="i" class="border-t border-vela-line">
              <td class="py-3 pr-4">
                <span class="inline-flex items-start gap-2">
                  <Check class="w-4 h-4 text-vela-blue mt-1 shrink-0" />
                  {{ row.us }}
                </span>
              </td>
              <td class="py-3 text-vela-muted">
                <span class="inline-flex items-start gap-2">
                  <X class="w-4 h-4 mt-1 shrink-0 text-slate-400" />
                  {{ row.them }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 6. Switching steps -->
    <section class="max-w-5xl mx-auto px-4 sm:px-6 py-16 border-t border-vela-line">
      <h2 class="text-2xl sm:text-3xl font-display font-extrabold mb-10">{{ t('home.steps.title') }}</h2>
      <ol class="grid grid-cols-1 sm:grid-cols-3 gap-8">
        <li v-for="(step, i) in steps" :key="i" class="reveal">
          <span
            class="inline-flex w-9 h-9 rounded-full bg-brand-gradient text-white font-bold items-center justify-center mb-3"
          >
            {{ i + 1 }}
          </span>
          <h3 class="font-bold mb-1">{{ step.title }}</h3>
          <p class="text-vela-muted text-sm leading-relaxed">{{ step.body }}</p>
        </li>
      </ol>
    </section>

    <!-- 7. Network privacy note + FAQ -->
    <section id="faq" class="max-w-3xl mx-auto px-4 sm:px-6 py-16 border-t border-vela-line">
      <div class="reveal mb-14">
        <h2 class="text-xl sm:text-2xl font-display font-extrabold mb-3">{{ t('home.network.title') }}</h2>
        <p class="text-vela-muted text-sm sm:text-base leading-relaxed">{{ t('home.network.body') }}</p>
        <p class="text-vela-muted text-sm sm:text-base leading-relaxed mt-3">{{ t('home.network.note') }}</p>
      </div>

      <h2 class="text-xl sm:text-2xl font-display font-extrabold mb-4">{{ t('home.faq.title') }}</h2>
      <div class="reveal divide-y divide-vela-line border-y border-vela-line">
        <div v-for="(faq, i) in faqs" :key="i">
          <button
            class="w-full flex items-center justify-between gap-4 py-4 text-left font-bold text-sm sm:text-base cursor-pointer"
            :aria-expanded="openFaq === i"
            @click="toggleFaq(i)"
          >
            {{ faq.q }}
            <Plus
              class="w-4 h-4 shrink-0 text-vela-muted transition-transform duration-200"
              :class="openFaq === i ? 'rotate-45' : ''"
            />
          </button>
          <p
            v-show="openFaq === i"
            class="pb-4 -mt-1 text-vela-muted text-sm leading-relaxed"
          >
            {{ faq.a }}
          </p>
        </div>
      </div>
    </section>

    <!-- 8. CTA -->
    <section class="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
      <div class="reveal cta-panel rounded-3xl text-white p-10 sm:p-16 text-center shadow-2xl shadow-slate-300/60">
        <h2 class="text-2xl sm:text-4xl font-display font-extrabold mb-3">{{ t('home.cta.title') }}</h2>
        <p class="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
          {{ t('home.cta.body') }}
        </p>
        <div class="flex justify-center">
          <GooglePlayButton />
        </div>
      </div>
    </section>
  </div>
</template>
