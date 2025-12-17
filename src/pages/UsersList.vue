<script setup lang="ts">
import { usersApi } from '@/api/users/users.api'
import { type User } from '@/api/users/users.types'
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const users = ref<User[]>([])
const route = useRoute()
const page = computed(() => {
  return route.query.page ? Number(route.query.page) : 1
})
const limit = computed(() => {
  return route.query.limit ? Number(route.query.limit) : 10
})

onMounted(async () => {
  populateUsersList()
})

const populateUsersList = async () => {
  try {
    const res = await usersApi.getAll({ _page: page.value, _limit: limit.value })
    users.value = res.data
  } catch (error) {
    console.log(error)
  }
}
</script>

<template>
  <div class="users-wrapper">Test users page</div>
</template>

<style scoped>
.users-wrapper {
  display: flex;
}
</style>
