import {
  apiClient,
  type ApiResponse,
  type PaginatedResponse,
} from '@/lib/api-client'
import type { Product, ProductFormValues, ProductListParams } from '../types'

const BASE = '/products'

export const productService = {
  async list(params?: ProductListParams): Promise<PaginatedResponse<Product>> {
    const { data } = await apiClient.get<PaginatedResponse<Product>>(BASE, {
      params,
    })
    return data
  },

  async getById(id: string): Promise<ApiResponse<Product>> {
    const { data } = await apiClient.get<ApiResponse<Product>>(`${BASE}/${id}`)
    return data
  },

  async create(payload: ProductFormValues): Promise<ApiResponse<Product>> {
    const { data } = await apiClient.post<ApiResponse<Product>>(BASE, payload)
    return data
  },

  async update(
    id: string,
    payload: Partial<ProductFormValues>
  ): Promise<ApiResponse<Product>> {
    const { data } = await apiClient.patch<ApiResponse<Product>>(
      `${BASE}/${id}`,
      payload
    )
    return data
  },

  async delete(id: string): Promise<ApiResponse<null>> {
    const { data } = await apiClient.delete<ApiResponse<null>>(`${BASE}/${id}`)
    return data
  },

  async bulkDelete(ids: string[]): Promise<ApiResponse<null>> {
    const { data } = await apiClient.post<ApiResponse<null>>(
      `${BASE}/bulk-delete`,
      { ids }
    )
    return data
  },

  async updateStatus(
    id: string,
    status: string
  ): Promise<ApiResponse<Product>> {
    const { data } = await apiClient.patch<ApiResponse<Product>>(
      `${BASE}/${id}/status`,
      { status }
    )
    return data
  },
}
