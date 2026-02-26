import { createFileRoute } from '@tanstack/react-router'
import { ProductDetail } from '@/features/products/product-detail'

export const Route = createFileRoute('/_authenticated/products/$productId/')({
  component: ProductDetail,
})
