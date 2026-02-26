import type { PaginationParams } from '@/lib/api-client'
import {
  apiClient,
  type ApiResponse,
  type PaginatedResponse,
} from '@/lib/api-client'
import type { Customer, CustomerFormValues } from '../types'

const BASE = '/customers'

export const customerService = {
  async list(params?: PaginationParams): Promise<PaginatedResponse<Customer>> {
    const { data } = await apiClient.get<PaginatedResponse<Customer>>(BASE, {
      params,
    })
    return data
  },
  async getById(id: string): Promise<ApiResponse<Customer>> {
    const { data } = await apiClient.get<ApiResponse<Customer>>(`${BASE}/${id}`)
    return data
  },
  async create(payload: CustomerFormValues): Promise<ApiResponse<Customer>> {
    const { data } = await apiClient.post<ApiResponse<Customer>>(BASE, payload)
    return data
  },
  async update(
    id: string,
    payload: Partial<CustomerFormValues>
  ): Promise<ApiResponse<Customer>> {
    const { data } = await apiClient.patch<ApiResponse<Customer>>(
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
