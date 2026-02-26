import { type ColumnDef } from '@tanstack/react-table'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/data-table'
import type { Product } from '../types'
import { ProductRowActions } from './product-row-actions'
import { ProductStatusBadge } from './product-status-badge'

export const productColumns: ColumnDef<Product>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label='Select all'
        className='translate-y-[2px]'
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label='Select row'
        className='translate-y-[2px]'
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Product' />
    ),
    meta: {
      className: 'ps-1 max-w-0 w-1/3',
      tdClassName: 'ps-4',
    },
    cell: ({ row }) => {
      const product = row.original
      return (
        <div className='flex items-center gap-3'>
          {product.images?.[0] ? (
            <img
              src={product.images[0].url}
              alt={product.images[0].alt || product.name}
              className='size-10 rounded-md border object-cover'
            />
          ) : (
            <div className='flex size-10 items-center justify-center rounded-md border bg-muted text-xs text-muted-foreground'>
              IMG
            </div>
          )}
          <div className='flex min-w-0 flex-col'>
            <span className='truncate font-medium'>{product.name}</span>
            <span className='truncate text-xs text-muted-foreground'>
              {product.sku}
            </span>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: 'categoryName',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Category' />
    ),
    cell: ({ row }) => (
      <Badge variant='outline'>{row.getValue('categoryName')}</Badge>
    ),
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
  },
  {
    accessorKey: 'price',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Price' />
    ),
    cell: ({ row }) => {
      const price = row.getValue<number>('price')
      const compareAt = row.original.compareAtPrice
      return (
        <div className='flex flex-col'>
          <span className='font-medium'>
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(price)}
          </span>
          {compareAt && compareAt > price && (
            <span className='text-xs text-muted-foreground line-through'>
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
              }).format(compareAt)}
            </span>
          )}
        </div>
      )
    },
  },
  {
    accessorKey: 'stock',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Stock' />
    ),
    cell: ({ row }) => {
      const stock = row.getValue<number>('stock')
      const threshold = row.original.lowStockThreshold
      const isLow = stock <= threshold && stock > 0
      return (
        <div className='flex items-center gap-2'>
          <span
            className={
              stock === 0
                ? 'font-medium text-destructive'
                : isLow
                  ? 'font-medium text-amber-600'
                  : ''
            }
          >
            {stock}
          </span>
          {isLow && (
            <Badge
              variant='outline'
              className='border-amber-300 text-amber-600'
            >
              Low
            </Badge>
          )}
        </div>
      )
    },
  },
  {
    accessorKey: 'status',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Status' />
    ),
    cell: ({ row }) => <ProductStatusBadge status={row.getValue('status')} />,
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
  },
  {
    id: 'actions',
    cell: ({ row }) => <ProductRowActions row={row} />,
  },
]
