import type { PaginationParams } from '@/lib/api-client'
import {
  apiClient,
  type ApiResponse,
  type PaginatedResponse,
} from '@/lib/api-client'
import type { Review } from '../types'

const BASE = '/reviews'

export const reviewService = {
  async list(params?: PaginationParams): Promise<PaginatedResponse<Review>> {
    const { data } = await apiClient.get<PaginatedResponse<Review>>(BASE, {
      params,
    })
    return data
  },
  async approve(id: string): Promise<ApiResponse<Review>> {
    const { data } = await apiClient.patch<ApiResponse<Review>>(
      `${BASE}/${id}/approve`
    )
    return data
  },
  async reject(id: string): Promise<ApiResponse<Review>> {
    const { data } = await apiClient.patch<ApiResponse<Review>>(
      `${BASE}/${id}/reject`
    )
    return data
  },
  async reply(id: string, reply: string): Promise<ApiResponse<Review>> {
    const { data } = await apiClient.post<ApiResponse<Review>>(
      `${BASE}/${id}/reply`,
      { reply }
    )
    return data
  },
  async delete(id: string): Promise<ApiResponse<null>> {
    const { data } = await apiClient.delete<ApiResponse<null>>(`${BASE}/${id}`)
    return data
  },
}
