import type { PaginationParams } from '@/lib/api-client'
import {
  apiClient,
  type ApiResponse,
  type PaginatedResponse,
} from '@/lib/api-client'
import type { Discount, DiscountFormValues } from '../types'

const BASE = '/discounts'

export const discountService = {
  async list(params?: PaginationParams): Promise<PaginatedResponse<Discount>> {
    const { data } = await apiClient.get<PaginatedResponse<Discount>>(BASE, {
      params,
    })
    return data
  },
  async getById(id: string): Promise<ApiResponse<Discount>> {
    const { data } = await apiClient.get<ApiResponse<Discount>>(`${BASE}/${id}`)
    return data
  },
  async create(payload: DiscountFormValues): Promise<ApiResponse<Discount>> {
    const { data } = await apiClient.post<ApiResponse<Discount>>(BASE, payload)
    return data
  },
  async update(
    id: string,
    payload: Partial<DiscountFormValues>
  ): Promise<ApiResponse<Discount>> {
    const { data } = await apiClient.patch<ApiResponse<Discount>>(
      `${BASE}/${id}`,
      payload
    )
    return data
  },
  async delete(id: string): Promise<ApiResponse<null>> {
    const { data } = await apiClient.delete<ApiResponse<null>>(`${BASE}/${id}`)
    return data
  },
  async toggleActive(
    id: string,
    isActive: boolean
  ): Promise<ApiResponse<Discount>> {
    const { data } = await apiClient.patch<ApiResponse<Discount>>(
      `${BASE}/${id}/toggle`,
      { isActive }
    )
    return data
  },
}
