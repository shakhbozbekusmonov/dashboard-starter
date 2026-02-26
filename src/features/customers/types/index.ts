import { z } from 'zod'

export const CustomerStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  BLOCKED: 'blocked',
} as const
export type CustomerStatus =
  (typeof CustomerStatus)[keyof typeof CustomerStatus]

export interface Customer {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  avatar: string | null
  status: CustomerStatus
  totalOrders: number
  totalSpent: number
  lastOrderDate: string | null
  address: CustomerAddress | null
  tags: string[]
  notes: string | null
  createdAt: string
  updatedAt: string
}

export interface CustomerAddress {
  address1: string
  address2: string | null
  city: string
  state: string
  postalCode: string
  country: string
}

export const customerFormSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional().or(z.literal('')),
  status: z.enum(['active', 'inactive', 'blocked']),
  tags: z.array(z.string()).default([]),
  notes: z.string().optional().or(z.literal('')),
})

export type CustomerFormValues = z.infer<typeof customerFormSchema>

export interface CustomerFilters {
  status?: CustomerStatus[]
  search?: string
  minSpent?: number
  maxSpent?: number
}
