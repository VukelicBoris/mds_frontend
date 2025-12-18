<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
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
