import { apiClient } from '@/shared/api/client'
import { type LoginResponse } from '../model/types'

export const login = async (username: string, password: string) => {
  const response = await apiClient.post<LoginResponse>('/auth/login', {
    username,
    password,
  })

  return response.data
}
