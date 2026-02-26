export interface Payment {
  id: string
  orderId: string
  orderNumber: string
  customerName: string
  customerEmail: string
  amount: number
  currency: string
  method:
    | 'credit_card'
    | 'debit_card'
    | 'paypal'
    | 'bank_transfer'
    | 'cash_on_delivery'
    | 'stripe'
  status: 'completed' | 'pending' | 'failed' | 'refunded' | 'partially_refunded'
  transactionId: string | null
  gateway: string
  refundedAmount: number
  metadata: Record<string, unknown> | null
  createdAt: string
  updatedAt: string
}

export interface PaymentFilters {
  status?: string[]
  method?: string[]
  dateFrom?: string
  dateTo?: string
  search?: string
}
