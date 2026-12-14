import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL

if (!BASE_URL) {
  throw new Error('NEXT_PUBLIC_API_URL is not configured')
}

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
})
