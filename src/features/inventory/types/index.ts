export interface InventoryItem {
  id: string
  productId: string
  productName: string
  sku: string
  currentStock: number
  reservedStock: number
  availableStock: number
  lowStockThreshold: number
  isLowStock: boolean
  warehouseId: string
  warehouseName: string
  lastRestocked: string | null
  updatedAt: string
}

export interface InventoryMovement {
  id: string
  productId: string
  productName: string
  type: 'in' | 'out' | 'adjustment' | 'return'
  quantity: number
  reason: string
  reference: string | null
  createdBy: string
  createdAt: string
}

export interface InventoryFilters {
  isLowStock?: boolean
  warehouseId?: string
  search?: string
}
