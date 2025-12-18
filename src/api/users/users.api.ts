import { http } from '..'
import type { GetUserListParams } from './users.types'

export const usersApi = {
  getAll: async (params: GetUserListParams) => {
    try {
      const res = await http.get('/users', { params })
      return res
    } catch (error) {
      console.log(error)
      throw error
    }
  },
  getById: async (id: string) => {
    try {
      const res = await http.get(`/users/${id}`)
      return res
    } catch (error) {
      console.log(error)
      throw error
    }
  },
  delete: async (id: number) => {
    try {
      const res = await http.delete(`/users/${id}`)
      return res
    } catch (error) {
      console.log(error)
      throw error
    }
  },
}
