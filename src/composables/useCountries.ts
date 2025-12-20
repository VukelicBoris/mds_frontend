import { countriesApi } from '@/api/countries/countries.api'
import type { Country } from '@/api/countries/countries.types'
import type { AutoCompleteCompleteEvent } from 'primevue'
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useCountries() {
  const route = useRoute()
  const router = useRouter()
  const countries = ref<Country[]>([])
  const countrySuggestions = ref<Country[]>([])
  const selectedCountry = ref<Country | null>(null)

  const fetchCountries = async () => {
    try {
      const res = await countriesApi.getAll()
      countries.value = res
      countrySuggestions.value = res
    } catch (error) {
      console.log(error)
    }
  }

  onMounted(() => {
    fetchCountries()
  })

  const handleCountrySelection = (country: Country) => {
    if (typeof country === 'object') {
      router.replace({ query: { ...route.query, page: '1', 'country.id': String(country.id) } })
    }
  }
  const handleCountrySearch = (event: AutoCompleteCompleteEvent) => {
    const res = countries.value.filter((c) =>
      c.name.toLowerCase().includes(event.query.toLowerCase()),
    )
    countrySuggestions.value = res
  }

  watch(
    [countries, () => route.query['country.id']],
    () => {
      const id = Number(route.query['country.id'])
      selectedCountry.value = id ? (countries.value.find((c) => Number(c.id) === id) ?? null) : null
    },
    { immediate: true },
  )

  return {
    countries,
    countrySuggestions,
    selectedCountry,
    handleCountrySelection,
    handleCountrySearch,
  }
}
