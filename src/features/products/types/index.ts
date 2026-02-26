import { z } from 'zod'

// ─── Enums ─────────────────────────────────────────────────────────

export const ProductStatus = {
  ACTIVE: 'active',
  DRAFT: 'draft',
  ARCHIVED: 'archived',
  OUT_OF_STOCK: 'out_of_stock',
} as const
export type ProductStatus = (typeof ProductStatus)[keyof typeof ProductStatus]

// ─── DTOs ──────────────────────────────────────────────────────────

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  sku: string
  barcode: string | null
  price: number
  compareAtPrice: number | null
  costPrice: number | null
  categoryId: string
  categoryName: string
  brand: string
  status: ProductStatus
  stock: number
  lowStockThreshold: number
  weight: number | null
  weightUnit: 'kg' | 'lb' | 'g' | 'oz'
  images: ProductImage[]
  tags: string[]
  isFeatured: boolean
  isDigital: boolean
  createdAt: string
  updatedAt: string
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  position: number
}

// ─── Form Types ────────────────────────────────────────────────────

export const productFormSchema = z.object({
  name: z.string().min(1, 'Product name is required').max(255),
  description: z.string().min(1, 'Description is required'),
  sku: z.string().min(1, 'SKU is required').max(100),
  barcode: z.string().max(100).optional(),
  price: z.coerce.number().min(0, 'Price must be positive'),
  compareAtPrice: z.coerce.number().min(0).default(0),
  costPrice: z.coerce.number().min(0).default(0),
  categoryId: z.string().min(1, 'Category is required'),
  brand: z.string().min(1, 'Brand is required').max(255),
  status: z.enum(['active', 'draft', 'archived', 'out_of_stock']),
  stock: z.coerce.number().int().min(0, 'Stock must be non-negative'),
  lowStockThreshold: z.coerce.number().int().min(0).default(10),
  weight: z.coerce.number().min(0).default(0),
  weightUnit: z.enum(['kg', 'lb', 'g', 'oz']).default('kg'),
  tags: z.array(z.string()).default([]),
  isFeatured: z.boolean().default(false),
  isDigital: z.boolean().default(false),
})

export type ProductFormValues = z.infer<typeof productFormSchema>
export type ProductFormInput = z.input<typeof productFormSchema>

// ─── API Types ─────────────────────────────────────────────────────

export interface ProductFilters {
  status?: ProductStatus[]
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  isFeatured?: boolean
  search?: string
}

export interface ProductListParams {
  page?: number
  pageSize?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  filters?: ProductFilters
}
