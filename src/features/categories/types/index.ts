import { z } from 'zod'

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  parentId: string | null
  parentName: string | null
  image: string | null
  productCount: number
  position: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export const categoryFormSchema = z.object({
  name: z.string().min(1, 'Category name is required').max(255),
  description: z.string().optional().or(z.literal('')),
  parentId: z.string().optional().or(z.literal('')),
  isActive: z.boolean().default(true),
  position: z.coerce.number().int().min(0).default(0),
})

export type CategoryFormValues = z.infer<typeof categoryFormSchema>
