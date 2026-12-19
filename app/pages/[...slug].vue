<script setup lang="ts">
// Unknown paths land on the home page of their locale, like the old SPA
// catch-all, instead of a 404.
const route = useRoute()
const home = route.path.startsWith('/id') ? '/id' : '/en'
await navigateTo(home)
</script>

<template>
  <div />
</template>
