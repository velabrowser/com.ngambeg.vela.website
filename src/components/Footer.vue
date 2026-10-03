<template>
  <footer class="border-t border-slate-200/80 bg-white/70 backdrop-blur-md pt-12 pb-8 mt-auto">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div
        class="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-100"
      >
        <!-- Logo & Brand Info -->
        <div class="flex items-center gap-3">
          <div
            class="w-9 h-9 rounded-xl overflow-hidden shadow-xs border border-slate-200 bg-vela-navy"
          >
            <img src="/vela_logo.png" alt="Vela Browser" class="w-full h-full object-cover" />
          </div>
          <div>
            <div class="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight">
              {{ t('brand.name') }}
            </div>
            <div class="text-xs text-slate-500">{{ t('brand.footerTagline') }}</div>
          </div>
        </div>

        <!-- Links -->
        <div
          class="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600"
        >
          <RouterLink to="/" class="hover:text-cyan-600 transition-colors cursor-pointer">
            {{ t('footer.home') }}
          </RouterLink>
          <a
            :href="PLAY_STORE_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-cyan-600 transition-colors"
          >
            {{ t('footer.play') }}
          </a>
          <RouterLink
            to="/p/privacy-policy"
            class="hover:text-cyan-600 transition-colors cursor-pointer"
          >
            {{ t('nav.privacy') }}
          </RouterLink>
          <RouterLink
            to="/p/terms-of-service"
            class="hover:text-cyan-600 transition-colors cursor-pointer"
          >
            {{ t('nav.terms') }}
          </RouterLink>
          <a
            :href="DEVELOPER_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-cyan-600 transition-colors"
          >
            {{ t('footer.website') }}
          </a>
          <a :href="`mailto:${SUPPORT_EMAIL}`" class="hover:text-cyan-600 transition-colors">
            {{ SUPPORT_EMAIL }}
          </a>
        </div>
      </div>

      <div class="pt-6 text-center text-xs text-slate-500">
        <p>&copy; 2026 {{ DEVELOPER_NAME }} (ngambeg.com). {{ t('footer.rights') }}</p>
      </div>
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
