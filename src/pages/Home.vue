<template>
  <div class="relative">
    <!-- Ambient background glow -->
    <div
      class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[480px] bg-radial from-cyan-500/12 via-blue-400/6 to-transparent pointer-events-none -z-10"
    />

    <!-- Hero -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-14 text-center">
      <div
        class="inline-flex items-center gap-2 text-xs font-bold text-cyan-700 tracking-widest uppercase mb-6"
      >
        <img src="/vela_logo.png" alt="Vela Browser" class="w-5 h-5 rounded-md" />
        <span>{{ t('home.hero.eyebrow') }}</span>
      </div>

      <h1
        class="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12] max-w-4xl mx-auto mb-6"
      >
        {{ t('home.hero.title') }}
      </h1>

      <p class="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
        {{ t('home.hero.body') }}
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <GooglePlayButton variant="dark" class="w-full sm:w-auto justify-center" />
        <a
          href="#inside"
          class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm shadow-sm border border-slate-200 transition-all hover:border-slate-300"
        >
          <span>{{ t('home.hero.ctaSecondary') }}</span>
          <ArrowDown class="w-4 h-4 text-cyan-600" />
        </a>
      </div>
    </section>

    <!-- Features -->
    <section id="inside" class="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div class="max-w-2xl mb-12">
        <span class="text-xs font-extrabold uppercase tracking-widest text-cyan-700 mb-2 block">
          {{ t('home.features.eyebrow') }}
        </span>
        <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          {{ t('home.features.title') }}
        </h2>
        <p class="text-slate-600 text-sm sm:text-base">{{ t('home.features.body') }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(feat, index) in features"
          :key="index"
          class="glass-card rounded-2xl p-6 sm:p-7 shadow-xs hover:shadow-lg hover:shadow-cyan-600/5 hover:-translate-y-1 transition-all duration-200 border border-slate-200/80 group"
        >
          <div
            class="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-500/20 text-cyan-600 flex items-center justify-center mb-5 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-200"
          >
            <component :is="feat.icon" class="w-6 h-6" />
          </div>
          <h3 class="font-bold text-lg text-slate-900 mb-2">{{ feat.title }}</h3>
          <p class="text-sm text-slate-600 leading-relaxed">{{ feat.description }}</p>
        </div>
      </div>
    </section>

    <!-- Network privacy -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div
        class="glass-card rounded-3xl p-6 sm:p-12 border border-slate-200/90 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
      >
        <div>
          <span class="text-xs font-extrabold uppercase tracking-widest text-cyan-700 mb-2 block">
            {{ t('home.network.eyebrow') }}
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
            {{ t('home.network.title') }}
          </h2>
          <p class="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
            {{ t('home.network.body') }}
          </p>
          <p
            class="text-sm text-slate-600 leading-relaxed bg-cyan-50/70 border border-cyan-500/20 rounded-2xl p-4"
          >
            {{ t('home.network.note') }}
          </p>
        </div>

        <div class="space-y-4">
          <div class="rounded-2xl border border-slate-200 bg-white/70 p-5">
            <div class="flex items-center gap-3 mb-2">
              <span
                class="w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-500/20 text-cyan-600 flex items-center justify-center shrink-0"
              >
                <Lock class="w-4.5 h-4.5" />
              </span>
              <h3 class="font-bold text-slate-900">{{ t('home.network.dns.title') }}</h3>
            </div>
            <p class="text-sm text-slate-600 leading-relaxed">{{ t('home.network.dns.body') }}</p>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-white/70 p-5">
            <div class="flex items-center gap-3 mb-2">
              <span
                class="w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-500/20 text-cyan-600 flex items-center justify-center shrink-0"
              >
                <Route class="w-4.5 h-4.5" />
              </span>
              <h3 class="font-bold text-slate-900">{{ t('home.network.proxy.title') }}</h3>
            </div>
            <p class="text-sm text-slate-600 leading-relaxed">{{ t('home.network.proxy.body') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Downloads and torrents -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div class="max-w-2xl mb-10">
        <span class="text-xs font-extrabold uppercase tracking-widest text-cyan-700 mb-2 block">
          {{ t('home.transfers.eyebrow') }}
        </span>
        <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {{ t('home.transfers.title') }}
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="glass-card rounded-2xl p-6 sm:p-7 border border-slate-200/80">
          <div class="flex items-center gap-3 mb-3">
            <span
              class="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-500/20 text-cyan-600 flex items-center justify-center shrink-0"
            >
              <HardDriveDownload class="w-5 h-5" />
            </span>
            <h3 class="font-bold text-lg text-slate-900">
              {{ t('home.transfers.downloads.title') }}
            </h3>
          </div>
          <p class="text-sm text-slate-600 leading-relaxed">
            {{ t('home.transfers.downloads.body') }}
          </p>
        </div>

        <div class="glass-card rounded-2xl p-6 sm:p-7 border border-slate-200/80">
          <div class="flex items-center gap-3 mb-3">
            <span
              class="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-500/20 text-cyan-600 flex items-center justify-center shrink-0"
            >
              <Magnet class="w-5 h-5" />
            </span>
            <h3 class="font-bold text-lg text-slate-900">
              {{ t('home.transfers.torrents.title') }}
            </h3>
          </div>
          <p class="text-sm text-slate-600 leading-relaxed">
            {{ t('home.transfers.torrents.body') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Also included -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
      <div class="flex items-center gap-2 mb-5">
        <Blocks class="w-4 h-4 text-cyan-600" />
        <span class="text-sm font-bold text-slate-900">{{ t('home.extras.title') }}</span>
      </div>
      <div class="flex flex-wrap gap-3">
        <span
          v-for="extra in extras"
          :key="extra.label"
          class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 shadow-xs"
        >
          <component :is="extra.icon" class="w-4 h-4 text-cyan-600" />
          {{ extra.label }}
        </span>
      </div>
    </section>

    <!-- Bottom CTA -->
    <section class="max-w-5xl mx-auto px-4 sm:px-6 py-12 mb-12">
      <div
        class="rounded-3xl gradient-brand text-white p-8 sm:p-14 text-center shadow-xl shadow-cyan-700/20 relative overflow-hidden"
      >
        <div class="relative z-10 max-w-2xl mx-auto">
          <h3 class="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white">
            {{ t('home.cta.title') }}
          </h3>
          <p class="text-sm sm:text-base text-cyan-50 mb-8 leading-relaxed">
            {{ t('home.cta.body') }}
          </p>
          <div class="flex justify-center">
            <GooglePlayButton variant="light" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'
import {
  Shield,
  Lock,
  Route,
  Magnet,
  HardDriveDownload,
  Globe,
  EyeOff,
  BookOpen,
  PictureInPicture2,
  QrCode,
  Radio,
  Inbox,
  SlidersHorizontal,
  ArrowDown,
  Blocks,
  LayoutGrid,
  Puzzle,
  Languages,
  Keyboard,
  Search,
  ShieldCheck,
  Play,
} from 'lucide-vue-next'
import GooglePlayButton from '../components/GooglePlayButton.vue'
import { useI18n } from '../i18n'

const { t } = useI18n()

const features = computed<Array<{ icon: Component; title: string; description: string }>>(() => [
  {
    icon: Globe,
    title: t('home.feature.engine.title'),
    description: t('home.feature.engine.body'),
  },
  {
    icon: Shield,
    title: t('home.feature.blocking.title'),
    description: t('home.feature.blocking.body'),
  },
  {
    icon: Lock,
    title: t('home.feature.dns.title'),
    description: t('home.feature.dns.body'),
  },
  {
    icon: Route,
    title: t('home.feature.proxy.title'),
    description: t('home.feature.proxy.body'),
  },
  {
    icon: EyeOff,
    title: t('home.feature.private.title'),
    description: t('home.feature.private.body'),
  },
  {
    icon: LayoutGrid,
    title: t('home.feature.quickaccess.title'),
    description: t('home.feature.quickaccess.body'),
  },
  {
    icon: Puzzle,
    title: t('home.feature.addons.title'),
    description: t('home.feature.addons.body'),
  },
  {
    icon: Languages,
    title: t('home.feature.translate.title'),
    description: t('home.feature.translate.body'),
  },
  {
    icon: Keyboard,
    title: t('home.feature.autofill.title'),
    description: t('home.feature.autofill.body'),
  },
  {
    icon: Magnet,
    title: t('home.feature.torrents.title'),
    description: t('home.feature.torrents.body'),
  },
])

const extras = computed<Array<{ icon: Component; label: string }>>(() => [
  { icon: BookOpen, label: t('home.extra.reader') },
  { icon: EyeOff, label: t('home.extra.private') },
  { icon: PictureInPicture2, label: t('home.extra.pip') },
  { icon: Radio, label: t('home.extra.audio') },
  { icon: QrCode, label: t('home.extra.qr') },
  { icon: Inbox, label: t('home.extra.bookmarks') },
  { icon: HardDriveDownload, label: t('home.extra.backup') },
  { icon: SlidersHorizontal, label: t('home.extra.trusted') },
  { icon: Search, label: t('home.extra.find') },
  { icon: ShieldCheck, label: t('home.extra.sitecontrols') },
  { icon: Play, label: t('home.extra.media') },
  { icon: Languages, label: t('home.extra.languages') },
])
</script>
