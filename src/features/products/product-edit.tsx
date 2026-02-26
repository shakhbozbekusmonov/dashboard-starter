import { useNavigate, useParams } from '@tanstack/react-router'
import { Skeleton } from '@/components/ui/skeleton'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { ProductForm } from './components/product-form'
import { useProduct, useUpdateProduct } from './hooks/use-products'
import type { ProductFormValues } from './types'

export function ProductEdit() {
  const { productId } = useParams({
    from: '/_authenticated/products/$productId/edit',
  })
  const navigate = useNavigate()
  const { data, isLoading } = useProduct(productId)
  const updateMutation = useUpdateProduct()

  const handleSubmit = (formData: ProductFormValues) => {
    updateMutation.mutate(
      { id: productId, payload: formData },
      {
        onSuccess: () => {
          navigate({ to: '/products/$productId', params: { productId } })
        },
      }
    )
  }

  if (isLoading) {
    return (
      <>
        <Header fixed>
          <Search />
          <div className='ms-auto flex items-center space-x-4'>
            <ThemeSwitch />
            <ProfileDropdown />
          </div>
        </Header>
        <Main className='flex flex-1 flex-col gap-6'>
          <Skeleton className='h-8 w-48' />
          <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
            <div className='space-y-6 lg:col-span-2'>
              <Skeleton className='h-64' />
              <Skeleton className='h-48' />
            </div>
            <Skeleton className='h-64' />
          </div>
        </Main>
      </>
    )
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
          <h2 className='text-2xl font-bold tracking-tight'>Edit Product</h2>
          <p className='text-muted-foreground'>
            Update product information for <strong>{data?.data.name}</strong>.
          </p>
        </div>
        {data?.data && (
          <ProductForm
            defaultValues={data.data}
            onSubmit={handleSubmit}
            isSubmitting={updateMutation.isPending}
          />
        )}
      </Main>
    </>
  )
}
