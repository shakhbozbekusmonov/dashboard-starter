import { createFileRoute } from '@tanstack/react-router'
import { CustomersList } from '@/features/customers'

export const Route = createFileRoute('/_authenticated/customers/')({
  component: CustomersList,
})
