import type { PaginationParams } from '@/lib/api-client'
import {
  apiClient,
  type ApiResponse,
  type PaginatedResponse,
} from '@/lib/api-client'
import type { Payment } from '../types'

const BASE = '/payments'

export const paymentService = {
  async list(params?: PaginationParams): Promise<PaginatedResponse<Payment>> {
    const { data } = await apiClient.get<PaginatedResponse<Payment>>(BASE, {
      params,
    })
    return data
  },
  async getById(id: string): Promise<ApiResponse<Payment>> {
    const { data } = await apiClient.get<ApiResponse<Payment>>(`${BASE}/${id}`)
    return data
  },
  async refund(id: string, amount: number): Promise<ApiResponse<Payment>> {
    const { data } = await apiClient.post<ApiResponse<Payment>>(
      `${BASE}/${id}/refund`,
      { amount }
    )
    return data
  },
}
