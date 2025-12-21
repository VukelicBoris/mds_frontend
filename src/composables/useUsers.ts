import { usersApi } from '@/api/users/users.api'
import type { User, Sort, Order, GetUserListParams } from '@/api/users/users.types'
import debounce from 'lodash.debounce'
import type { PageState, AutoCompleteCompleteEvent } from 'primevue'
import { ref, computed, watch, onBeforeUnmount, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCountries } from './useCountries'
import { useRoles } from './useRoles'
import { useToast } from 'primevue/usetoast'

export function useUsers() {
  const users = ref<User[]>([])
  const total = ref<number>(0)
  const isLoading = ref<boolean>(false)
  const toast = useToast()

  const { countrySuggestions, selectedCountry, handleCountrySelection, handleCountrySearch } =
    useCountries()

  const { roleSuggestions, selectedRole, handleRoleSelection, handleRoleSearch } = useRoles()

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
      isLoading.value = true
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
      toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to fetch users.' })
    } finally {
      isLoading.value = false
    }
  }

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

  const handleSortChange = (value: Sort) => {
    router.replace({ query: { ...route.query, page: '1', _sort: String(value.id) } })
  }
  const handleOrderChange = (value: Order) => {
    router.replace({ query: { ...route.query, page: '1', _order: String(value.id) } })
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

  return {
    users,
    total,
    countrySuggestions,
    selectedCountry,
    roleSuggestions,
    selectedRole,
    searchInput,
    sort,
    sortOptions,
    order,
    orderOptions,
    selectedUser,
    deleteUserDialog,
    deletingUser,
    confirmDeleteUser,
    cancelDelete,
    deleteUser,
    handleRoleSearch,
    handleRoleSelection,
    handleCountrySearch,
    handleCountrySelection,
    handleSortChange,
    handleOrderChange,
    handleClearFilters,
    handlePageChange,
    first,
    limit,
    isLoading,
  }
}
