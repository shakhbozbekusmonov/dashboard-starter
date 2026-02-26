import type { PaginationParams } from '@/lib/api-client'
import {
  apiClient,
  type ApiResponse,
  type PaginatedResponse,
} from '@/lib/api-client'
import type { Category, CategoryFormValues } from '../types'

const BASE = '/categories'

export const categoryService = {
  async list(params?: PaginationParams): Promise<PaginatedResponse<Category>> {
    const { data } = await apiClient.get<PaginatedResponse<Category>>(BASE, {
      params,
    })
    return data
  },
  async getById(id: string): Promise<ApiResponse<Category>> {
    const { data } = await apiClient.get<ApiResponse<Category>>(`${BASE}/${id}`)
    return data
  },
  async create(payload: CategoryFormValues): Promise<ApiResponse<Category>> {
    const { data } = await apiClient.post<ApiResponse<Category>>(BASE, payload)
    return data
  },
  async update(
    id: string,
    payload: Partial<CategoryFormValues>
  ): Promise<ApiResponse<Category>> {
    const { data } = await apiClient.patch<ApiResponse<Category>>(
      `${BASE}/${id}`,
      payload
    )
    return data
  },
  async delete(id: string): Promise<ApiResponse<null>> {
    const { data } = await apiClient.delete<ApiResponse<null>>(`${BASE}/${id}`)
    return data
  },
}
