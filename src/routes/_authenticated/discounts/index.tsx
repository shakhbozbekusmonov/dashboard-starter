import { createFileRoute } from '@tanstack/react-router'
import { DiscountsList } from '@/features/discounts'

export const Route = createFileRoute('/_authenticated/discounts/')({
  component: DiscountsList,
})
