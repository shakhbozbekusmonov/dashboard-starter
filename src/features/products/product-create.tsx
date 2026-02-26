import { useNavigate } from '@tanstack/react-router'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { ProductForm } from './components/product-form'
import { useCreateProduct } from './hooks/use-products'
import type { ProductFormValues } from './types'

export function ProductCreate() {
  const navigate = useNavigate()
  const createMutation = useCreateProduct()

  const handleSubmit = (data: ProductFormValues) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        navigate({ to: '/products' })
      },
    })
  }

  return (
    <>
      <Header fixed>
        <Search />
        <div className='ms-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>

      <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
        <div>
          <h2 className='text-2xl font-bold tracking-tight'>Create Product</h2>
          <p className='text-muted-foreground'>
            Add a new product to your catalog.
          </p>
        </div>
        <ProductForm
          onSubmit={handleSubmit}
          isSubmitting={createMutation.isPending}
        />
      </Main>
    </>
  )
}
