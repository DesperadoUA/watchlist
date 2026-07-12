<template>
  <main>
    <h1>Watchlist</h1>
    <p v-if="health">API ok</p>
    <p v-else>API offline</p>
  </main>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const { data: health } = await useFetch(`${config.public.apiBase}/health`, {
  server: false,
})
</script>
