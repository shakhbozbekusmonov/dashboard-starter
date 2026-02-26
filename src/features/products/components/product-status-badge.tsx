import { Badge } from '@/components/ui/badge'
import { type ProductStatus } from '../types'

const statusConfig: Record<
  ProductStatus,
  {
    label: string
    variant: 'default' | 'secondary' | 'destructive' | 'outline'
  }
> = {
  active: { label: 'Active', variant: 'default' },
  draft: { label: 'Draft', variant: 'secondary' },
  archived: { label: 'Archived', variant: 'outline' },
  out_of_stock: { label: 'Out of Stock', variant: 'destructive' },
}

type ProductStatusBadgeProps = {
  status: ProductStatus
}

export function ProductStatusBadge({ status }: ProductStatusBadgeProps) {
  const config = statusConfig[status]
  if (!config) return null

  return <Badge variant={config.variant}>{config.label}</Badge>
}
