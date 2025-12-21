import debounce from 'lodash.debounce'
import { onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useSearch(queryKey: string) {
  const route = useRoute()
  const router = useRouter()

  const searchInput = ref<string>('')

  const updateSearchQuery = debounce((value: string) => {
    const query: Record<string, string> = {
      ...route.query,
      page: '1',
    }
    if (value) {
      query[queryKey] = value
    } else {
      delete query[queryKey]
    }
    router.replace({
      query: query,
    })
  }, 400)

  watch(searchInput, (value) => {
    updateSearchQuery(value)
  })

  watch(
    () => route.query[queryKey],
    (q) => {
      searchInput.value = q ? String(q) : ''
    },
    { immediate: true },
  )

  onBeforeUnmount(() => {
    updateSearchQuery.cancel()
  })

  return {
    searchInput,
    updateSearchQuery,
  }
}
