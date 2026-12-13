<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, ExternalLink, Mail } from 'lucide-vue-next'
import {
  useI18n,
  localizedPath,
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
  links?: SectionLink[]
}

const router = useRouter()
const { t } = useI18n()

const sections = computed<Section[]>(() => [
  { title: t('terms.s1Title'), body: t('terms.s1Body') },
  { title: t('terms.s2Title'), body: t('terms.s2Body') },
  { title: t('terms.s3Title'), body: t('terms.s3Body') },
  { title: t('terms.s4Title'), body: t('terms.s4Body') },
  { title: t('terms.s5Title'), body: t('terms.s5Body') },
  { title: t('terms.s6Title'), body: t('terms.s6Body') },
  { title: t('terms.s7Title'), body: t('terms.s7Body') },
  { title: t('terms.s8Title'), body: t('terms.s8Body') },
  { title: t('terms.s9Title'), body: t('terms.s9Body') },
  {
    title: t('terms.s10Title'),
    body: t('terms.s10Body'),
    links: [
      { href: `mailto:${SUPPORT_EMAIL}`, label: SUPPORT_EMAIL, icon: 'mail' },
      { href: PLAY_DEVELOPER_URL, label: t('legal.playPage') },
    ],
  },
])
</script>

<template>
  <div class="bg-[radial-gradient(70%_40%_at_85%_0%,rgba(37,99,235,0.08),transparent_70%)]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20">
    <button
      @click="router.push(localizedPath('/'))"
      class="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors mb-8 cursor-pointer"
    >
      <ArrowLeft class="w-4 h-4" />
      {{ t('legal.back') }}
    </button>

    <div class="mono-label text-blue-600 mb-3">
      {{ t('legal.eyebrow') }}
    </div>
    <h1 class="font-display font-semibold text-4xl sm:text-5xl leading-[1.05] tracking-tight text-slate-900 mb-6">
      {{ t('terms.title') }}
    </h1>

    <div class="rounded-2xl bg-slate-50 p-5 sm:p-6 mb-8 sm:mb-10">
      <dl class="space-y-1.5 text-xs sm:text-sm">
        <div class="flex flex-wrap gap-x-2">
          <dt class="font-semibold text-slate-500">{{ t('legal.application') }}:</dt>
          <dd class="text-slate-900 break-words">{{ APP_NAME }}</dd>
        </div>
        <div class="flex flex-wrap gap-x-2">
          <dt class="font-semibold text-slate-500">{{ t('legal.package') }}:</dt>
          <dd class="text-slate-900 break-all">{{ PACKAGE_NAME }}</dd>
        </div>
        <div class="flex flex-wrap gap-x-2">
          <dt class="font-semibold text-slate-500">{{ t('legal.developer') }}:</dt>
          <dd class="text-slate-900">{{ DEVELOPER_NAME }}</dd>
        </div>
        <div class="flex flex-wrap gap-x-2">
          <dt class="font-semibold text-slate-500">{{ t('legal.updated') }}:</dt>
          <dd class="text-slate-900">{{ LAST_UPDATED }}</dd>
        </div>
        <div class="flex flex-wrap gap-x-2">
          <dt class="font-semibold text-slate-500">{{ t('legal.contact') }}:</dt>
          <dd>
            <a
              :href="`mailto:${SUPPORT_EMAIL}`"
              class="text-blue-700 underline font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >{{ SUPPORT_EMAIL }}</a
            >
          </dd>
        </div>
      </dl>
    </div>

    <p class="text-slate-500 leading-relaxed mb-10">{{ t('terms.intro') }}</p>

    <div class="space-y-8">
      <section v-for="(section, index) in sections" :key="index">
        <h2 class="font-display font-semibold text-xl text-slate-900 mb-2">
          {{ index + 1 }}. {{ section.title }}
        </h2>
        <p class="text-slate-500 leading-relaxed">{{ section.body }}</p>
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
  </div>
</template>
