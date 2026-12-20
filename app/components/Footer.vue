<template>
  <footer class="pt-16 pb-10">
    <div class="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col items-center gap-7 text-center">
      <div class="flex items-center gap-2.5">
        <img src="/vela_logo.png" alt="Vela Browser" class="w-7 h-7 rounded-lg" />
        <span class="font-display font-bold text-sm text-slate-900 tracking-tight">
          {{ t('brand.name') }}
        </span>
      </div>

      <nav class="flex flex-col items-center gap-3" aria-label="Footer">
        <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-500">
          <NuxtLink
            :to="localePath('/')"
            class="hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {{ t('footer.home') }}
          </NuxtLink>
          <NuxtLink
            :to="localePath('/p/privacy-policy')"
            class="hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {{ t('nav.privacy') }}
          </NuxtLink>
          <NuxtLink
            :to="localePath('/p/terms-of-service')"
            class="hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {{ t('nav.terms') }}
          </NuxtLink>
          <a
            href="https://www.ngambeg.com/p/contact"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {{ t('footer.contact') }}
          </a>
        </div>
      </nav>

      <p class="text-xs text-slate-400">
        &copy; 2026 <a href="https://ngambeg.com" title="Ngambeg Cyber Media">{{ DEVELOPER_NAME }}</a>. {{ t('footer.rights') }}
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { DEVELOPER_NAME } from '~/utils/site'

const { t } = useI18n()
const localePath = useLocalePath()
</script>
