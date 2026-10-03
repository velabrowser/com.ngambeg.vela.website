<template>
  <footer class="border-t border-slate-200/80 bg-white/70 backdrop-blur-md pt-12 pb-8 mt-auto">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-100">
        <!-- Logo & Brand Info -->
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl overflow-hidden shadow-xs border border-slate-200 bg-vela-navy">
            <img src="/vela_logo.png" alt="Vela Browser Icon" class="w-full h-full object-cover" />
          </div>
          <div>
            <div class="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight">
              Vela Browser
            </div>
            <div class="text-xs text-slate-500">
              A privacy-first browser by Ngambeg Cyber Media
            </div>
          </div>
        </div>

        <!-- Links -->
        <div class="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600">
          <RouterLink
            to="/"
            class="hover:text-cyan-600 transition-colors cursor-pointer"
          >
            Home
          </RouterLink>
          <a
            :href="PLAY_STORE_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-cyan-600 transition-colors"
          >
            Google Play
          </a>
          <RouterLink
            to="/p/privacy-policy"
            class="hover:text-cyan-600 transition-colors cursor-pointer"
          >
            Privacy Policy
          </RouterLink>
          <RouterLink
            to="/p/terms-of-service"
            class="hover:text-cyan-600 transition-colors cursor-pointer"
          >
            Terms of Service
          </RouterLink>
          <a
            href="https://www.ngambeg.com"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-cyan-600 transition-colors"
          >
            ngambeg.com
          </a>
          <a
            href="mailto:support@ngambeg.com"
            class="hover:text-cyan-600 transition-colors"
          >
            support@ngambeg.com
          </a>
        </div>
      </div>

      <div class="pt-6 text-center text-xs text-slate-500">
        <p>&copy; 2026 Ngambeg Cyber Media (ngambeg.com). All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.ngambeg.vela';
</script>
