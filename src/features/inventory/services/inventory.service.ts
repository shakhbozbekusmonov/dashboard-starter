import type { PaginationParams } from '@/lib/api-client'
import {
  apiClient,
  type ApiResponse,
  type PaginatedResponse,
} from '@/lib/api-client'
import type { InventoryItem, InventoryMovement } from '../types'

const BASE = '/inventory'

export const inventoryService = {
  async list(
    params?: PaginationParams
  ): Promise<PaginatedResponse<InventoryItem>> {
    const { data } = await apiClient.get<PaginatedResponse<InventoryItem>>(
      BASE,
      { params }
    )
    return data
  },
  async adjust(
    productId: string,
    payload: { quantity: number; reason: string }
  ): Promise<ApiResponse<InventoryItem>> {
    const { data } = await apiClient.post<ApiResponse<InventoryItem>>(
      `${BASE}/${productId}/adjust`,
      payload
    )
    return data
  },
  async getMovements(
    productId: string,
    params?: PaginationParams
  ): Promise<PaginatedResponse<InventoryMovement>> {
    const { data } = await apiClient.get<PaginatedResponse<InventoryMovement>>(
      `${BASE}/${productId}/movements`,
      { params }
    )
    return data
  },
}
