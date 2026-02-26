import { createFileRoute } from '@tanstack/react-router'
import { DiscountCreate } from '@/features/discounts/discount-create'

export const Route = createFileRoute('/_authenticated/discounts/new')({
  component: DiscountCreate,
})
