<template>
  <a
    :href="PLAY_STORE_URL"
    target="_blank"
    rel="noopener noreferrer"
    :class="`inline-flex items-center gap-3 h-12 sm:h-14 pl-5 sm:pl-6 pr-5 sm:pr-6 rounded-full font-display font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] select-none ${
      light
        ? 'bg-white text-slate-900 hover:shadow-float'
        : 'bg-slate-900 text-[#f8f8f8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18),0_2px_4px_0_rgba(0,0,0,0.16),0_18px_40px_-10px_rgba(0,0,0,0.34)]'
    } ${className}`"
  >
    <div class="w-6 h-6 flex items-center justify-center shrink-0">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.609 1.814C3.375 2.062 3.242 2.441 3.242 2.95v18.1c0 .509.133.888.367 1.136l.062.062 10.134-10.134v-.228L3.671 1.752l-.062.062z"
          fill="#00D3FF"
        />
        <path
          d="M17.18 15.223l-3.375-3.375v-.228l3.375-3.375.076.044 4.004 2.275c1.144.65 1.144 1.71 0 2.36l-4.004 2.275-.076.024z"
          fill="#FFCE00"
        />
        <path
          d="M13.805 11.62L3.609 21.814c.375.397.994.446 1.696.047l11.875-6.746-3.375-3.495z"
          fill="#FF3A44"
        />
        <path
          d="M13.805 12.38l3.375-3.495L5.305 2.139c-.702-.399-1.321-.35-1.696.047L13.805 12.38z"
          fill="#00E676"
        />
      </svg>
    </div>
    <div class="flex flex-col text-left leading-none">
      <span class="text-[10px] uppercase tracking-[0.14em] font-semibold opacity-60">
        {{ t('gp.getItOn') }}
      </span>
      <span class="text-[15px] sm:text-base font-semibold tracking-tight mt-0.5">
        {{ t('gp.googlePlay') }}
      </span>
    </div>
  </a>
</template>

<script setup lang="ts">
import { useI18n, PLAY_STORE_URL } from '../i18n'

defineProps<{ light?: boolean; className?: string }>()

const { t } = useI18n()
</script>
