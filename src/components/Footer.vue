<template>
  <footer class="py-10">
    <div class="max-w-6xl mx-auto px-6 flex flex-col items-center gap-5 text-center">
      <div class="flex items-center gap-2.5">
        <img src="/vela_logo.png" alt="Vela Browser" class="w-7 h-7 rounded-lg" />
        <span class="font-display font-bold text-sm text-slate-900 tracking-tight">
          {{ t('brand.name') }}
        </span>
      </div>

      <nav
        class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-500 hover:text-blue-600"
        aria-label="Footer"
      >
        <RouterLink to="/" class="hover:text-blue-600 transition-colors cursor-pointer">
          {{ t('footer.home') }}
        </RouterLink>
        <a
          :href="PLAY_STORE_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-blue-600 transition-colors"
        >
          {{ t('footer.play') }}
        </a>
        <RouterLink
          to="/p/privacy-policy"
          class="hover:text-blue-600 transition-colors cursor-pointer"
        >
          {{ t('nav.privacy') }}
        </RouterLink>
        <RouterLink
          to="/p/terms-of-service"
          class="hover:text-blue-600 transition-colors cursor-pointer"
        >
          {{ t('nav.terms') }}
        </RouterLink>
        <a
          :href="DEVELOPER_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-blue-600 transition-colors"
        >
          {{ t('footer.website') }}
        </a>
        <a :href="`mailto:${SUPPORT_EMAIL}`" class="hover:text-blue-600 transition-colors">
          {{ SUPPORT_EMAIL }}
        </a>
      </nav>

      <p class="text-[11px] text-slate-400">
        &copy; 2026 {{ DEVELOPER_NAME }} (ngambeg.com). {{ t('footer.rights') }}
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import {
  useI18n,
  PLAY_STORE_URL,
  SUPPORT_EMAIL,
  DEVELOPER_URL,
  DEVELOPER_NAME,
} from '../i18n'

const { t } = useI18n()
</script>
