import type { Country } from '../countries/countries.types'
import type { Role } from '../roles/roles.types'

export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  avatar: string
  country: Country
  role: Role
}

export interface GetUserListParams {
  _limit: number
  _page: number
  'role.id'?: number
  'country.id'?: number
  q?: string
  _sort?: string
  _order?: string
}

export interface Sort {
  id: Exclude<keyof User, 'avatar' | 'country' | 'role'>
  name: string
}

export interface Order {
  id: string
  name: string
}
