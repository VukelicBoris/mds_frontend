import { http } from '..'
import type { Role } from './roles.types'

export const rolesApi = {
  getAll: async (): Promise<Role[]> => {
    try {
      const res = await http.get('/roles')
      return res.data
    } catch (error) {
      console.log(error)
      throw error
    }
  },
  getById: async (id: string): Promise<Role> => {
    try {
      const res = await http.get(`/roles/${id}`)
      return res.data
    } catch (error) {
      console.log(error)
      throw error
    }
  },
}
