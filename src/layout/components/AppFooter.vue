<script setup lang="ts">
import { Button } from 'primevue'
</script>

<template>
  <footer class="p-4 flex justify-center gap-4">
    <a href="https://www.linkedin.com/company/mds-informaticki-inzenjering/" target="_blank">
      <Button size="large" icon="pi pi-linkedin" rounded />
    </a>
    <a href="https://www.youtube.com/user/MDSBelgrade" target="_blank">
      <Button size="large" icon="pi pi-youtube" rounded />
    </a>
    <a
      href="https://www.instagram.com/mds_ing/"
      target="_blank"
      class="socialmediaig w-inline-block"
    >
      <Button size="large" icon="pi pi-instagram" rounded />
    </a>
  </footer>
</template>

<style lang="css" scoped>
footer {
  background-color: var(--p-button-primary-background);
}
</style>
