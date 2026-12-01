<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, ExternalLink, Mail } from 'lucide-vue-next'
import {
  useI18n,
  APP_NAME,
  PACKAGE_NAME,
  DEVELOPER_NAME,
  SUPPORT_EMAIL,
  PLAY_DEVELOPER_URL,
  LAST_UPDATED,
} from '../i18n'

interface SectionLink {
  href: string
  label: string
  icon?: 'mail'
}

interface Section {
  title: string
  body: string
  items?: string[]
  links?: SectionLink[]
}

const router = useRouter()
const { t } = useI18n()

const sections = computed<Section[]>(() => [
  { title: t('privacy.s1Title'), body: t('privacy.s1Body') },
  { title: t('privacy.s2Title'), body: t('privacy.s2Body') },
  { title: t('privacy.s3Title'), body: t('privacy.s3Body') },
  {
    title: t('privacy.s4Title'),
    body: t('privacy.s4Body'),
    items: [
      t('privacy.s4Item1'),
      t('privacy.s4Item2'),
      t('privacy.s4Item3'),
      t('privacy.s4Item4'),
      t('privacy.s4Item5'),
      t('privacy.s4Item6'),
      t('privacy.s4Item7'),
    ],
  },
  { title: t('privacy.s5Title'), body: t('privacy.s5Body') },
  { title: t('privacy.s6Title'), body: t('privacy.s6Body') },
  { title: t('privacy.s7Title'), body: t('privacy.s7Body') },
  { title: t('privacy.s8Title'), body: t('privacy.s8Body') },
  { title: t('privacy.s9Title'), body: t('privacy.s9Body') },
  { title: t('privacy.s10Title'), body: t('privacy.s10Body') },
  {
    title: t('privacy.s11Title'),
    body: t('privacy.s11Body'),
    links: [
      { href: `mailto:${SUPPORT_EMAIL}`, label: SUPPORT_EMAIL, icon: 'mail' },
      { href: PLAY_DEVELOPER_URL, label: t('legal.playPage') },
    ],
  },
])
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-10 sm:pb-14">
    <button
      @click="router.push('/')"
      class="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors mb-8 cursor-pointer"
    >
      <ArrowLeft class="w-4 h-4" />
      {{ t('legal.back') }}
    </button>

    <div class="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 mb-3">
      {{ t('legal.eyebrow') }}
    </div>
    <h1 class="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
      {{ t('privacy.title') }}
    </h1>

    <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 mb-8">
      <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
        <strong class="text-slate-900">{{ t('legal.application') }}:</strong> {{ APP_NAME }} &bull;
        <strong class="text-slate-900">{{ t('legal.package') }}:</strong> {{ PACKAGE_NAME }} &bull;
        <strong class="text-slate-900">{{ t('legal.developer') }}:</strong> {{ DEVELOPER_NAME }}
        (ngambeg.com) &bull;
        <strong class="text-slate-900">{{ t('legal.updated') }}:</strong> {{ LAST_UPDATED }} &bull;
        <strong class="text-slate-900">{{ t('legal.contact') }}:</strong>
        <a :href="`mailto:${SUPPORT_EMAIL}`" class="text-blue-600 underline font-medium">{{
          SUPPORT_EMAIL
        }}</a>
      </p>
    </div>

    <p class="text-slate-600 leading-relaxed mb-10">{{ t('privacy.summary') }}</p>

    <div class="space-y-8">
      <section v-for="(section, index) in sections" :key="index">
        <h2 class="text-lg font-bold text-slate-900 mb-2">
          {{ index + 1 }}. {{ section.title }}
        </h2>
        <p class="text-slate-600 leading-relaxed">{{ section.body }}</p>
        <ul v-if="section.items" class="list-disc list-inside mt-3 space-y-1 text-sm text-slate-600">
          <li v-for="item in section.items" :key="item">{{ item }}</li>
        </ul>
        <div v-if="section.links" class="flex flex-wrap gap-x-5 gap-y-2 mt-3">
          <a
            v-for="link in section.links"
            :key="link.href"
            :href="link.href"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            {{ link.label }}
            <Mail v-if="link.icon === 'mail'" class="w-3.5 h-3.5" />
            <ExternalLink v-else class="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  </div>
</template>
