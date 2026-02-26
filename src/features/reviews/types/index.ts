export interface Review {
  id: string
  productId: string
  productName: string
  customerId: string
  customerName: string
  customerAvatar: string | null
  rating: number
  title: string
  comment: string
  status: 'pending' | 'approved' | 'rejected'
  isVerifiedPurchase: boolean
  helpfulCount: number
  reply: string | null
  repliedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface ReviewFilters {
  status?: string[]
  rating?: number[]
  isVerifiedPurchase?: boolean
  search?: string
}
