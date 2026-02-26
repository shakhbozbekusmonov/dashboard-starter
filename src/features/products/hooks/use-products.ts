import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import type { ApiResponse, PaginatedResponse } from '@/lib/api-client'
import { productService } from '../services/product.service'
import type { Product, ProductFormValues, ProductListParams } from '../types'

// ─── Query Keys ────────────────────────────────────────────────────

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (params?: ProductListParams) =>
    [...productKeys.lists(), params] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
}

// ─── Queries ───────────────────────────────────────────────────────

export function useProducts(
  params?: ProductListParams,
  options?: Partial<UseQueryOptions<PaginatedResponse<Product>>>
) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => productService.list(params),
    ...options,
  })
}

export function useProduct(
  id: string,
  options?: Partial<UseQueryOptions<ApiResponse<Product>>>
) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productService.getById(id),
    enabled: !!id,
    ...options,
  })
}

// ─── Mutations ─────────────────────────────────────────────────────

export function useCreateProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: ProductFormValues) => productService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.lists() })
      toast.success('Product created successfully')
    },
  })
}

export function useUpdateProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: Partial<ProductFormValues>
    }) => productService.update(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: productKeys.lists() })
      queryClient.invalidateQueries({
        queryKey: productKeys.detail(variables.id),
      })
      toast.success('Product updated successfully')
    },
  })
}

export function useDeleteProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => productService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.lists() })
      toast.success('Product deleted successfully')
    },
  })
}

export function useBulkDeleteProducts() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (ids: string[]) => productService.bulkDelete(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.lists() })
      toast.success('Products deleted successfully')
    },
  })
}
