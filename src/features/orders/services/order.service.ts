import type { PaginationParams } from '@/lib/api-client'
import {
  apiClient,
  type ApiResponse,
  type PaginatedResponse,
} from '@/lib/api-client'
import type { Order, OrderStatusUpdateValues } from '../types'

const BASE = '/orders'

export const orderService = {
  async list(params?: PaginationParams): Promise<PaginatedResponse<Order>> {
    const { data } = await apiClient.get<PaginatedResponse<Order>>(BASE, {
      params,
    })
    return data
  },
  async getById(id: string): Promise<ApiResponse<Order>> {
    const { data } = await apiClient.get<ApiResponse<Order>>(`${BASE}/${id}`)
    return data
  },
  async updateStatus(
    id: string,
    payload: OrderStatusUpdateValues
  ): Promise<ApiResponse<Order>> {
    const { data } = await apiClient.patch<ApiResponse<Order>>(
      `${BASE}/${id}/status`,
      payload
    )
    return data
  },
  async cancel(id: string, reason: string): Promise<ApiResponse<Order>> {
    const { data } = await apiClient.post<ApiResponse<Order>>(
      `${BASE}/${id}/cancel`,
      { reason }
    )
    return data
  },
}
