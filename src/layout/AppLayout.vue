<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <div class="app-wrapper flex flex-col">
    <AppHeader />
    <div class="flex flex-col grow-1 overflow-auto">
      <RouterView />
      <AppFooter />
    </div>
  </div>
</template>

<style scoped>
.app-wrapper {
  height: 100%;
}
</style>
