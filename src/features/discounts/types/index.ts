import { z } from 'zod'

export const DiscountType = {
  PERCENTAGE: 'percentage',
  FIXED_AMOUNT: 'fixed_amount',
  FREE_SHIPPING: 'free_shipping',
  BUY_X_GET_Y: 'buy_x_get_y',
} as const
export type DiscountType = (typeof DiscountType)[keyof typeof DiscountType]

export interface Discount {
  id: string
  code: string
  name: string
  description: string | null
  type: DiscountType
  value: number
  minOrderAmount: number | null
  maxUses: number | null
  usedCount: number
  maxUsesPerCustomer: number | null
  applicableTo: 'all' | 'specific_products' | 'specific_categories'
  productIds: string[]
  categoryIds: string[]
  startsAt: string
  endsAt: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export const discountFormSchema = z.object({
  code: z
    .string()
    .min(1, 'Code is required')
    .max(50)
    .regex(/^[A-Z0-9_-]+$/, 'Code must be uppercase alphanumeric'),
  name: z.string().min(1, 'Name is required').max(255),
  description: z.string().optional(),
  type: z.enum(['percentage', 'fixed_amount', 'free_shipping', 'buy_x_get_y']),
  value: z.coerce.number().min(0, 'Value must be positive'),
  minOrderAmount: z.coerce.number().min(0).default(0),
  maxUses: z.coerce.number().int().min(0).default(0),
  maxUsesPerCustomer: z.coerce.number().int().min(0).default(0),
  applicableTo: z
    .enum(['all', 'specific_products', 'specific_categories'])
    .default('all'),
  startsAt: z.string().min(1, 'Start date is required'),
  endsAt: z.string().optional(),
  isActive: z.boolean().default(true),
})

export type DiscountFormValues = z.infer<typeof discountFormSchema>
export type DiscountFormInput = z.input<typeof discountFormSchema>

export interface DiscountFilters {
  type?: DiscountType[]
  isActive?: boolean
  search?: string
}
