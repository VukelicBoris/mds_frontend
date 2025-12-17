<script setup lang="ts">
import { usersApi } from '@/api/users/users.api'
import { type GetUserListParams, type User } from '@/api/users/users.types'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import { AutoComplete, Paginator, type AutoCompleteCompleteEvent, type PageState } from 'primevue'
import { countriesApi } from '@/api/countries/countries.api'
import type { Country } from '@/api/countries/countries.types'
import { rolesApi } from '@/api/roles/roles.api'
import type { Role } from '@/api/roles/roles.types'

const users = ref<User[]>([])
const total = ref<number>(0)
const countries = ref<Country[]>([])
const roles = ref<Role[]>([])
const roleSuggestions = ref<Role[]>([])
const selectedRole = ref<Role | null>(null)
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

const fetchUsers = async () => {
  try {
    const params: GetUserListParams = { _page: page.value, _limit: limit.value }

    if (selectedRole.value != null) params['role.id'] = selectedRole.value.id

    const res = await usersApi.getAll(params)
    total.value = Number(res.headers['x-total-count'] ?? 0)
    users.value = res.data
  } catch (error) {
    console.log(error)
  }
}

const fetchCountries = async () => {
  try {
    const res = await countriesApi.getAll()
    countries.value = res
  } catch (error) {
    console.log(error)
  }
}

const fetchRoles = async () => {
  try {
    const res = await rolesApi.getAll()
    roles.value = res
    roleSuggestions.value = res
  } catch (error) {
    console.log(error)
  }
}

onMounted(() => {
  fetchCountries()
  fetchRoles()
})

watch(
  [page, limit, () => route.query['role.id']],
  () => {
    fetchUsers()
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

const handleRoleSelection = (role: Role) => {
  if (typeof role === 'object') {
    router.replace({ query: { ...route.query, page: '1', 'role.id': String(role.id) } })
  } else {
    const newQuery = { ...route.query }
    delete newQuery['role.id']
    console.log(newQuery)

    router.replace({
      query: newQuery,
    })
  }
}
const handleRoleSearch = (event: AutoCompleteCompleteEvent) => {
  console.log('handleRoleSearch', event)
  const res = roles.value.filter((r) => r.name.toLowerCase().includes(event.query.toLowerCase()))
  console.log(res)

  roleSuggestions.value = res
}

watch(
  [roles, () => route.query['role.id']],
  () => {
    const id = Number(route.query['role.id'])
    selectedRole.value = Number.isFinite(id)
      ? (roles.value.find((r) => Number(r.id) === id) ?? null)
      : null
  },
  { immediate: true },
)
</script>

<template>
  <div class="flex flex-column">
    <h1>Users</h1>
    <AutoComplete
      v-model="selectedRole"
      optionLabel="name"
      dropdown
      :suggestions="roleSuggestions"
      @complete="handleRoleSearch"
      @update:modelValue="handleRoleSelection"
      placeholder="Role"
    />
    <DataTable :value="users">
      <Column field="id" header="Id"></Column>
      <Column field="firstName" header="Name"></Column>
      <Column field="lastName" header="Last Name"></Column>
      <Column field="email" header="Email"></Column>
      <Column field="role.name" header="Role"></Column>
      <Column field="country.name" header="Country"></Column>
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
