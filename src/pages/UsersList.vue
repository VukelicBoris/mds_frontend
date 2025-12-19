<script setup lang="ts">
import { usersApi } from '@/api/users/users.api'
import { type Order, type GetUserListParams, type Sort, type User } from '@/api/users/users.types'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import {
  AutoComplete,
  Button,
  Card,
  Dialog,
  FloatLabel,
  InputText,
  Paginator,
  Select,
  type AutoCompleteCompleteEvent,
  type PageState,
} from 'primevue'
import { countriesApi } from '@/api/countries/countries.api'
import type { Country } from '@/api/countries/countries.types'
import { rolesApi } from '@/api/roles/roles.api'
import type { Role } from '@/api/roles/roles.types'
import debounce from 'lodash.debounce'

const users = ref<User[]>([])
const total = ref<number>(0)

const countries = ref<Country[]>([])
const countrySuggestions = ref<Country[]>([])
const selectedCountry = ref<Country | null>(null)

const roles = ref<Role[]>([])
const roleSuggestions = ref<Role[]>([])
const selectedRole = ref<Role | null>(null)

const searchInput = ref<string>('')

const sort = ref<Sort | null>(null)
const sortOptions = ref<Sort[]>([
  { id: 'id', name: 'Id' },
  { id: 'firstName', name: 'First Name' },
  { id: 'lastName', name: 'Last Name' },
  { id: 'email', name: 'Email' },
])

const order = ref<Order | null>(null)
const orderOptions = ref<Order[]>([
  { id: 'asc', name: 'Ascending' },
  { id: 'desc', name: 'Descending' },
])

const selectedUser = ref<User | null>(null)
const deleteUserDialog = ref<boolean>(false)
const deletingUser = ref<boolean>(false)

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

    if (route.query['role.id']) params['role.id'] = Number(route.query['role.id'])
    if (route.query['country.id']) params['country.id'] = Number(route.query['country.id'])
    if (route.query['q']) params['q'] = String(route.query['q'])
    if (route.query['_sort']) params['_sort'] = String(route.query['_sort'])
    if (route.query['_order']) params['_order'] = String(route.query['_order'])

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
    countrySuggestions.value = res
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
  [
    page,
    limit,
    () => route.query['role.id'],
    () => route.query['country.id'],
    () => route.query['q'],
    () => route.query['_sort'],
    () => route.query['_order'],
  ],
  () => {
    fetchUsers()
  },
  { immediate: true },
)

const updateSearchQuery = debounce((value: string) => {
  const query: Record<string, string> = {
    ...route.query,
    page: '1',
  }
  if (value) {
    query['q'] = value
  } else {
    delete query['q']
  }
  router.replace({
    query: query,
  })
}, 400)

watch(searchInput, (value) => {
  updateSearchQuery(value)
})

const handleClearFilters = () => {
  selectedRole.value = null
  selectedCountry.value = null
  searchInput.value = ''
  sort.value = null
  order.value = null

  router.replace({
    query: {
      page: route.query.page ?? '1',
      limit: route.query.limit ?? '10',
    },
  })
}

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
  }
}
const handleCountrySelection = (country: Country) => {
  if (typeof country === 'object') {
    router.replace({ query: { ...route.query, page: '1', 'country.id': String(country.id) } })
  }
}
const handleSortChange = (value: Sort) => {
  router.replace({ query: { ...route.query, page: '1', _sort: String(value.id) } })
}
const handleOrderChange = (value: Order) => {
  router.replace({ query: { ...route.query, page: '1', _order: String(value.id) } })
}

const handleRoleSearch = (event: AutoCompleteCompleteEvent) => {
  const res = roles.value.filter((r) => r.name.toLowerCase().includes(event.query.toLowerCase()))
  console.log(res)

  roleSuggestions.value = res
}
const handleCountrySearch = (event: AutoCompleteCompleteEvent) => {
  const res = countries.value.filter((c) =>
    c.name.toLowerCase().includes(event.query.toLowerCase()),
  )
  countrySuggestions.value = res
}

const confirmDeleteUser = (user: User) => {
  selectedUser.value = user
  deleteUserDialog.value = true
}
const cancelDelete = () => {
  deleteUserDialog.value = false
  selectedUser.value = null
}
const deleteUser = async () => {
  if (selectedUser.value?.id) {
    try {
      deletingUser.value = true
      await usersApi.delete(selectedUser.value?.id)
      fetchUsers()
      deletingUser.value = false
      deleteUserDialog.value = false
      selectedUser.value = null
    } catch (error) {
      console.log(error)
    }
  }
}

watch(
  [roles, () => route.query['role.id']],
  () => {
    const id = Number(route.query['role.id'])
    selectedRole.value = id ? (roles.value.find((r) => Number(r.id) === id) ?? null) : null
  },
  { immediate: true },
)
watch(
  [countries, () => route.query['country.id']],
  () => {
    const id = Number(route.query['country.id'])
    selectedCountry.value = id ? (countries.value.find((c) => Number(c.id) === id) ?? null) : null
  },
  { immediate: true },
)
watch(
  () => route.query['q'],
  (q) => {
    searchInput.value = q ? String(q) : ''
  },
  { immediate: true },
)
watch(
  [() => route.query['_sort']],
  () => {
    const id = String(route.query['_sort'])
    sort.value = id ? (sortOptions.value.find((s) => String(s.id) === id) ?? null) : null
  },
  { immediate: true },
)
watch(
  [() => route.query['_order']],
  () => {
    const id = String(route.query['_order'])
    order.value = id ? (orderOptions.value.find((o) => String(o.id) === id) ?? null) : null
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  updateSearchQuery.cancel()
})
</script>

<template>
  <div class="flex flex-col p-4 users-wrapper">
    <h1 class="text-4xl font-bold">Users</h1>
    <div class="mt-4 hidden lg:block">
      <DataTable :value="users">
        <template #header>
          <div class="flex flex-row justify-between items-start">
            <div class="flex flex-row gap-4 flex-wrap">
              <FloatLabel>
                <InputText id="search" v-model="searchInput" />
                <label for="search">Search</label>
              </FloatLabel>
              <FloatLabel>
                <AutoComplete
                  v-model="selectedRole"
                  optionLabel="name"
                  dropdown
                  :suggestions="roleSuggestions"
                  @complete="handleRoleSearch"
                  @update:modelValue="handleRoleSelection"
                  inputId="role"
                />
                <label for="role">Role</label>
              </FloatLabel>
              <FloatLabel>
                <AutoComplete
                  v-model="selectedCountry"
                  optionLabel="name"
                  dropdown
                  :suggestions="countrySuggestions"
                  @complete="handleCountrySearch"
                  @update:modelValue="handleCountrySelection"
                  inputId="country"
                />
                <label for="country">Country</label>
              </FloatLabel>
              <FloatLabel>
                <Select
                  id="sort"
                  v-model="sort"
                  :options="sortOptions"
                  @update:modelValue="handleSortChange"
                  optionLabel="name"
                  class="min-w-30"
                />
                <label for="sort">Sort</label>
              </FloatLabel>
              <FloatLabel>
                <Select
                  id="order"
                  v-model="order"
                  :options="orderOptions"
                  @update:modelValue="handleOrderChange"
                  optionLabel="name"
                  class="min-w-30"
                />
                <label for="order">Order</label>
              </FloatLabel>
            </div>
            <Button class="min-w-30" label="Clear filters" @click="handleClearFilters" />
          </div>
        </template>
        <Column field="id" header="Id"></Column>
        <Column field="firstName" header="Name"></Column>
        <Column field="lastName" header="Last Name"></Column>
        <Column field="email" header="Email"></Column>
        <Column field="role.name" header="Role"></Column>
        <Column field="country.name" header="Country"></Column>
        <Column field="actions" alignFrozen="right" frozen header="Actions">
          <template #body="slotProps">
            <Button
              icon="pi pi-trash"
              variant="outlined"
              rounded
              severity="danger"
              @click="confirmDeleteUser(slotProps.data)"
            />
          </template>
        </Column>
        <template #empty>
          <div class="p-4 text-center text-gray-500">No users found.</div>
        </template>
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
    <div class="flex flex-wrap justify-center gap-4 lg:hidden mt-4">
      <Card v-for="user in users" :key="user.id" style="width: 25rem; overflow: hidden">
        <template #title>
          <div class="flex flex-column items-center gap-4">
            <img v-if="user.avatar" :src="user.avatar" class="max-h-12 max-w-12 rounded-full" />
            <span>{{ `${user.firstName} ${user.lastName}` }}</span>
          </div>
        </template>
        <template #subtitle>{{ user.email }}</template>
        <template #content>
          <p class="m-0">
            This user is from <b>{{ user.country.name }}</b> and has the role of
            <b>{{ user.role.name }}</b>
          </p>
        </template>
        <template #footer>
          <div class="flex gap-4 mt-1 justify-end">
            <Button
              icon="pi pi-trash"
              variant="outlined"
              rounded
              severity="danger"
              @click="confirmDeleteUser(user)"
            />
          </div>
        </template>
      </Card>
      <Paginator
        :rows="limit"
        :first="first"
        :totalRecords="total"
        :rowsPerPageOptions="[10, 20, 30]"
        @page="handlePageChange"
      ></Paginator>
    </div>
    <Dialog
      v-model:visible="deleteUserDialog"
      :style="{ width: '450px' }"
      header="Confirm"
      :modal="true"
    >
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="selectedUser"
          >Are you sure you want to delete user
          <b>{{ `${selectedUser.firstName} ${selectedUser.lastName}` }}</b
          >?</span
        >
      </div>
      <template #footer>
        <Button
          label="No"
          icon="pi pi-times"
          text
          @click="cancelDelete"
          severity="secondary"
          variant="text"
        />
        <Button
          label="Yes"
          :disabled="deletingUser"
          :loading="deletingUser"
          icon="pi pi-check"
          @click="deleteUser"
          severity="danger"
        />
      </template>
    </Dialog>
  </div>
</template>

<style scoped>
.users-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
