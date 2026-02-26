export interface AnalyticsOverview {
  totalRevenue: number
  revenueChange: number
  totalOrders: number
  ordersChange: number
  averageOrderValue: number
  aovChange: number
  totalCustomers: number
  customersChange: number
  conversionRate: number
  conversionChange: number
}

export interface RevenueDataPoint {
  date: string
  revenue: number
  orders: number
}

export interface TopProduct {
  id: string
  name: string
  image: string | null
  totalSold: number
  revenue: number
}

export interface TopCategory {
  id: string
  name: string
  totalSold: number
  revenue: number
  percentage: number
}

export interface AnalyticsFilters {
  period: '7d' | '30d' | '90d' | '12m' | 'custom'
  dateFrom?: string
  dateTo?: string
}
