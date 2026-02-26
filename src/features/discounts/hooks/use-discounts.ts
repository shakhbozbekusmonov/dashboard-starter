import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { PaginationParams } from '@/lib/api-client'
import { discountService } from '../services/discount.service'
import type { DiscountFormValues } from '../types'

export const discountKeys = {
  all: ['discounts'] as const,
  lists: () => [...discountKeys.all, 'list'] as const,
  list: (params?: PaginationParams) =>
    [...discountKeys.lists(), params] as const,
  details: () => [...discountKeys.all, 'detail'] as const,
  detail: (id: string) => [...discountKeys.details(), id] as const,
}

export function useDiscounts(params?: PaginationParams) {
  return useQuery({
    queryKey: discountKeys.list(params),
    queryFn: () => discountService.list(params),
  })
}

export function useDiscount(id: string) {
  return useQuery({
    queryKey: discountKeys.detail(id),
    queryFn: () => discountService.getById(id),
    enabled: !!id,
  })
}

export function useCreateDiscount() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: DiscountFormValues) => discountService.create(p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: discountKeys.lists() })
      toast.success('Discount created')
    },
  })
}

export function useUpdateDiscount() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: Partial<DiscountFormValues>
    }) => discountService.update(id, payload),
    onSuccess: (_, v) => {
      qc.invalidateQueries({ queryKey: discountKeys.lists() })
      qc.invalidateQueries({ queryKey: discountKeys.detail(v.id) })
      toast.success('Discount updated')
    },
  })
}

export function useDeleteDiscount() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => discountService.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: discountKeys.lists() })
      toast.success('Discount deleted')
    },
  })
}
