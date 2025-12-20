import { rolesApi } from '@/api/roles/roles.api'
import type { Role } from '@/api/roles/roles.types'
import type { AutoCompleteCompleteEvent } from 'primevue'
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useRoles() {
  const route = useRoute()
  const router = useRouter()
  const roles = ref<Role[]>([])
  const roleSuggestions = ref<Role[]>([])
  const selectedRole = ref<Role | null>(null)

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
    fetchRoles()
  })

  const handleRoleSelection = (role: Role) => {
    if (typeof role === 'object') {
      router.replace({ query: { ...route.query, page: '1', 'role.id': String(role.id) } })
    }
  }
  const handleRoleSearch = (event: AutoCompleteCompleteEvent) => {
    const res = roles.value.filter((r) => r.name.toLowerCase().includes(event.query.toLowerCase()))
    roleSuggestions.value = res
  }

  watch(
    [roles, () => route.query['role.id']],
    () => {
      const id = Number(route.query['role.id'])
      selectedRole.value = id ? (roles.value.find((r) => Number(r.id) === id) ?? null) : null
    },
    { immediate: true },
  )

  return {
    roles,
    roleSuggestions,
    selectedRole,
    handleRoleSelection,
    handleRoleSearch,
  }
}
