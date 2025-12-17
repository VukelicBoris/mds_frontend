import axios from 'axios'

export const BACKEND_URL = 'http://localhost:1008'

export const http = axios.create({
  baseURL: BACKEND_URL,
  timeout: 5000,
})
