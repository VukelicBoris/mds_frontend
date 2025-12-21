<script setup lang="ts">
import { Toast } from 'primevue'
import { RouterView } from 'vue-router'
</script>

<template>
  <Toast />
  <RouterView />
</template>

<style>
@import 'tailwindcss';
body {
  margin: 0;
  height: 100vh;
  color: var(--p-text-color);
}
#app {
  height: 100%;
}
</style>
