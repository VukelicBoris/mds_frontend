<script setup lang="ts">
import { usersApi } from '@/api/users/users.api'
import { type User } from '@/api/users/users.types'
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import { Paginator, type PageState } from 'primevue'

const users = ref<User[]>([])
const total = ref<number>(0)
const route = useRoute()
const router = useRouter()

const page = computed(() => {
  return route.query.page ? Number(route.query.page) : 1
})
const limit = computed(() => {
  return route.query.limit ? Number(route.query.limit) : 10
})
const first = computed(() => {
  return (page.value - 1) * limit.value
})

const populateUsersList = async () => {
  try {
    const res = await usersApi.getAll({ _page: page.value, _limit: limit.value })
    total.value = Number(res.headers['x-total-count'] ?? 0)
    users.value = res.data
  } catch (error) {
    console.log(error)
  }
}

watch(
  [page, limit],
  () => {
    populateUsersList()
  },
  { immediate: true },
)

const handlePageChange = (event: PageState) => {
  router.replace({
    query: {
      ...route.query,
      page: String(event.page + 1),
      limit: String(event.rows),
    },
  })
}
</script>

<template>
  <div class="flex flex-column">
    <h1>Users</h1>
    <DataTable :value="users">
      <Column field="id" header="Id"></Column>
      <Column field="name" header="Name"></Column>
      <Column field="lastName" header="Last Name"></Column>
      <Column field="email" header="Email"></Column>
      <Column field="actions" header="Actions"></Column>
      <template #footer>
        <Paginator
          :rows="limit"
          :first="first"
          :totalRecords="total"
          :rowsPerPageOptions="[10, 20, 30]"
          @page="handlePageChange"
        ></Paginator>
      </template>
    </DataTable>
  </div>
</template>

<style scoped></style>
