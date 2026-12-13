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
          <RouterLink
            :to="localizedPath('/')"
            class="hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {{ t('footer.home') }}
          </RouterLink>
          <RouterLink
            :to="localizedPath('/p/privacy-policy')"
            class="hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {{ t('nav.privacy') }}
          </RouterLink>
          <RouterLink
            :to="localizedPath('/p/terms-of-service')"
            class="hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {{ t('nav.terms') }}
          </RouterLink>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs text-slate-400">
          <a
            :href="PLAY_STORE_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {{ t('footer.play') }}
          </a>
          <a
            :href="DEVELOPER_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {{ t('footer.website') }}
          </a>
          <a
            :href="`mailto:${SUPPORT_EMAIL}`"
            class="hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {{ SUPPORT_EMAIL }}
          </a>
        </div>
      </nav>

      <div class="flex flex-col items-center gap-2">
        <span class="text-xs font-medium text-slate-500">{{ t('footer.moreFrom') }}</span>
        <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
          <a
            v-for="p in MORE_FROM"
            :key="p.url"
            :href="p.url"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            {{ p.name }}
          </a>
        </div>
      </div>

      <p class="text-xs text-slate-400">
        &copy; 2026 {{ DEVELOPER_NAME }} (ngambeg.com). {{ t('footer.rights') }}
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import {
  useI18n,
  localizedPath,
  PLAY_STORE_URL,
  SUPPORT_EMAIL,
  DEVELOPER_URL,
  DEVELOPER_NAME,
} from '../i18n'

const { t } = useI18n()

const MORE_FROM = [
  { name: 'Alarm', url: 'https://alarm.ngambeg.com' },
  { name: 'AI Merah Putih', url: 'https://aimerahputih.ngambeg.com' },
  { name: 'BlockIQ Puzzle', url: 'https://blockiqpuzzle.ngambeg.com' },
  { name: 'Bounce Ball', url: 'https://bounce.ngambeg.com' },
  { name: 'Compound Interest Calculator', url: 'https://compoundinterestcalculator.ngambeg.com' },
  { name: 'Financial Toolkit', url: 'https://financialtoolkit.ngambeg.com' },
  { name: 'Gabut', url: 'https://games.ngambeg.com' },
  { name: 'InternetMeter', url: 'https://internetmeter.ngambeg.com' },
  { name: 'Orange Novel', url: 'https://orangenovel.ngambeg.com' },
  { name: 'PDF Toolkit', url: 'https://pdftoolkit.ngambeg.com' },
  { name: 'Pejuang CPNS', url: 'https://pejuangcpns.ngambeg.com' },
  { name: 'Psikotes', url: 'https://psikotes.ngambeg.com' },
  { name: 'Sawit Run', url: 'https://sawitrun.ngambeg.com' },
  { name: 'Seberapa Indonesia Kamu', url: 'https://seberapaindonesia.ngambeg.com' },
  { name: 'SmashFest', url: 'https://smashfest.ngambeg.com' },
  { name: 'WetonKu', url: 'https://wetonku.ngambeg.com' },
  { name: 'Zombie Defense', url: 'https://zombie.ngambeg.com' },
]
</script>
