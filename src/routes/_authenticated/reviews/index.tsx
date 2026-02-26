import { createFileRoute } from '@tanstack/react-router'
import { ReviewsList } from '@/features/reviews'

export const Route = createFileRoute('/_authenticated/reviews/')({
  component: ReviewsList,
})
