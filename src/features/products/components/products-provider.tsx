import React, { useState } from 'react'
import useDialogState from '@/hooks/use-dialog-state'
import type { Product } from '../types'

type ProductDialogType = 'create' | 'update' | 'delete' | 'import'

type ProductsContextType = {
  open: ProductDialogType | null
  setOpen: (str: ProductDialogType | null) => void
  currentRow: Product | null
  setCurrentRow: React.Dispatch<React.SetStateAction<Product | null>>
}

const ProductsContext = React.createContext<ProductsContextType | null>(null)

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useDialogState<ProductDialogType>(null)
  const [currentRow, setCurrentRow] = useState<Product | null>(null)

  return (
    <ProductsContext value={{ open, setOpen, currentRow, setCurrentRow }}>
      {children}
    </ProductsContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useProductsContext = () => {
  const ctx = React.useContext(ProductsContext)
  if (!ctx) {
    throw new Error('useProductsContext must be used within <ProductsProvider>')
  }
  return ctx
}
