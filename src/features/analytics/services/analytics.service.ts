import { apiClient, type ApiResponse } from '@/lib/api-client'
import type {
  AnalyticsFilters,
  AnalyticsOverview,
  RevenueDataPoint,
  TopCategory,
  TopProduct,
} from '../types'

const BASE = '/analytics'

export const analyticsService = {
  async getOverview(
    filters?: AnalyticsFilters
  ): Promise<ApiResponse<AnalyticsOverview>> {
    const { data } = await apiClient.get<ApiResponse<AnalyticsOverview>>(
      `${BASE}/overview`,
      { params: filters }
    )
    return data
  },
  async getRevenueChart(
    filters?: AnalyticsFilters
  ): Promise<ApiResponse<RevenueDataPoint[]>> {
    const { data } = await apiClient.get<ApiResponse<RevenueDataPoint[]>>(
      `${BASE}/revenue`,
      { params: filters }
    )
    return data
  },
  async getTopProducts(
    filters?: AnalyticsFilters
  ): Promise<ApiResponse<TopProduct[]>> {
    const { data } = await apiClient.get<ApiResponse<TopProduct[]>>(
      `${BASE}/top-products`,
      { params: filters }
    )
    return data
  },
  async getTopCategories(
    filters?: AnalyticsFilters
  ): Promise<ApiResponse<TopCategory[]>> {
    const { data } = await apiClient.get<ApiResponse<TopCategory[]>>(
      `${BASE}/top-categories`,
      { params: filters }
    )
    return data
  },
}
