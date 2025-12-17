<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <div class="app-wrapper">
    <AppHeader />
    <div class="page-wrapper">
      <RouterView />
    </div>
    <AppFooter />
  </div>
</template>

<style scoped>
.app-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.page-wrapper {
  flex-grow: 1;
  overflow: auto;
}
</style>
