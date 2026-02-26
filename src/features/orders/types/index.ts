import { z } from 'zod'

export const OrderStatus = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
  ON_HOLD: 'on_hold',
} as const
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus]

export const PaymentStatus = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded',
  PARTIALLY_REFUNDED: 'partially_refunded',
} as const
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus]

export interface OrderItem {
  id: string
  productId: string
  productName: string
  productImage: string | null
  sku: string
  quantity: number
  unitPrice: number
  totalPrice: number
}

export interface OrderAddress {
  firstName: string
  lastName: string
  address1: string
  address2: string | null
  city: string
  state: string
  postalCode: string
  country: string
  phone: string
}

export interface Order {
  id: string
  orderNumber: string
  customerId: string
  customerName: string
  customerEmail: string
  status: OrderStatus
  paymentStatus: PaymentStatus
  paymentMethod: string
  items: OrderItem[]
  shippingAddress: OrderAddress
  billingAddress: OrderAddress
  subtotal: number
  shippingCost: number
  tax: number
  discount: number
  total: number
  notes: string | null
  trackingNumber: string | null
  createdAt: string
  updatedAt: string
}

export const orderStatusUpdateSchema = z.object({
  status: z.enum([
    'pending',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
    'refunded',
    'on_hold',
  ]),
  trackingNumber: z.string().optional(),
  notes: z.string().optional(),
})

export type OrderStatusUpdateValues = z.infer<typeof orderStatusUpdateSchema>

export interface OrderFilters {
  status?: OrderStatus[]
  paymentStatus?: PaymentStatus[]
  dateFrom?: string
  dateTo?: string
  search?: string
}
