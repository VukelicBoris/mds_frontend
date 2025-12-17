import { http } from '..'
import type { Country } from './countries.types'

export const countriesApi = {
  getAll: async (): Promise<Country[]> => {
    try {
      const res = await http.get('/countries')
      return res.data
    } catch (error) {
      console.log(error)
      throw error
    }
  },
  getById: async (id: string): Promise<Country> => {
    try {
      const res = await http.get(`/countries/${id}`)
      return res.data
    } catch (error) {
      console.log(error)
      throw error
    }
  },
}
