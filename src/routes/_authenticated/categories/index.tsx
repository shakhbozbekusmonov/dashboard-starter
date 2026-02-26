import { createFileRoute } from '@tanstack/react-router'
import { CategoriesList } from '@/features/categories'

export const Route = createFileRoute('/_authenticated/categories/')({
  component: CategoriesList,
})
