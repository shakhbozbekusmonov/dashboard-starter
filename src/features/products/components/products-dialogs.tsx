import { ProductDeleteDialog } from './product-delete-dialog'
import { useProductsContext } from './products-provider'

export function ProductsDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useProductsContext()

  return (
    <>
      {currentRow && (
        <ProductDeleteDialog
          open={open === 'delete'}
          onOpenChange={(isOpen) => {
            setOpen(isOpen ? 'delete' : null)
            if (!isOpen) setCurrentRow(null)
          }}
          product={currentRow}
        />
      )}
    </>
  )
}
