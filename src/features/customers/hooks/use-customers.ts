import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type { PaginationParams } from '@/lib/api-client'
import { customerService } from '../services/customer.service'
import type { CustomerFormValues } from '../types'

export const customerKeys = {
  all: ['customers'] as const,
  lists: () => [...customerKeys.all, 'list'] as const,
  list: (params?: PaginationParams) =>
    [...customerKeys.lists(), params] as const,
  details: () => [...customerKeys.all, 'detail'] as const,
  detail: (id: string) => [...customerKeys.details(), id] as const,
}

export function useCustomers(params?: PaginationParams) {
  return useQuery({
    queryKey: customerKeys.list(params),
    queryFn: () => customerService.list(params),
  })
}

export function useCustomer(id: string) {
  return useQuery({
    queryKey: customerKeys.detail(id),
    queryFn: () => customerService.getById(id),
    enabled: !!id,
  })
}

export function useCreateCustomer() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: CustomerFormValues) => customerService.create(p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: customerKeys.lists() })
      toast.success('Customer created')
    },
  })
}

export function useUpdateCustomer() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: Partial<CustomerFormValues>
    }) => customerService.update(id, payload),
    onSuccess: (_, v) => {
      qc.invalidateQueries({ queryKey: customerKeys.lists() })
      qc.invalidateQueries({ queryKey: customerKeys.detail(v.id) })
      toast.success('Customer updated')
    },
  })
}

export function useDeleteCustomer() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => customerService.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: customerKeys.lists() })
      toast.success('Customer deleted')
    },
  })
}
