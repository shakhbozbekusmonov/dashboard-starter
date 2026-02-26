import { useNavigate, useParams } from '@tanstack/react-router'
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { ProductStatusBadge } from './components/product-status-badge'
import { useProduct } from './hooks/use-products'

export function ProductDetail() {
  const { productId } = useParams({
    from: '/_authenticated/products/$productId/',
  })
  const navigate = useNavigate()
  const { data, isLoading } = useProduct(productId)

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
            </div>
            <Skeleton className='h-48' />
          </div>
        </Main>
      </>
    )
  }

  const product = data?.data

  if (!product) {
    return (
      <>
        <Header fixed>
          <Search />
          <div className='ms-auto flex items-center space-x-4'>
            <ThemeSwitch />
            <ProfileDropdown />
          </div>
        </Header>
        <Main className='flex flex-1 items-center justify-center'>
          <p className='text-muted-foreground'>Product not found.</p>
        </Main>
      </>
    )
  }

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)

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
        <div className='flex flex-wrap items-center justify-between gap-4'>
          <div className='flex items-center gap-4'>
            <Button
              variant='outline'
              size='icon'
              onClick={() => navigate({ to: '/products' })}
            >
              <ArrowLeft className='h-4 w-4' />
            </Button>
            <div>
              <h2 className='text-2xl font-bold tracking-tight'>
                {product.name}
              </h2>
              <p className='text-muted-foreground'>SKU: {product.sku}</p>
            </div>
          </div>
          <div className='flex gap-2'>
            <Button
              variant='outline'
              onClick={() =>
                navigate({
                  to: '/products/$productId/edit',
                  params: { productId },
                })
              }
            >
              <Pencil className='mr-2 h-4 w-4' />
              Edit
            </Button>
            <Button variant='destructive'>
              <Trash2 className='mr-2 h-4 w-4' />
              Delete
            </Button>
          </div>
        </div>

        <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
          <div className='space-y-6 lg:col-span-2'>
            <Card>
              <CardHeader>
                <CardTitle>General Information</CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div>
                  <p className='text-sm font-medium text-muted-foreground'>
                    Description
                  </p>
                  <p className='mt-1'>{product.description}</p>
                </div>
                <Separator />
                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <p className='text-sm font-medium text-muted-foreground'>
                      Brand
                    </p>
                    <p className='mt-1'>{product.brand}</p>
                  </div>
                  <div>
                    <p className='text-sm font-medium text-muted-foreground'>
                      Category
                    </p>
                    <p className='mt-1'>{product.categoryName}</p>
                  </div>
                </div>
                {product.tags.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <p className='mb-2 text-sm font-medium text-muted-foreground'>
                        Tags
                      </p>
                      <div className='flex flex-wrap gap-2'>
                        {product.tags.map((tag) => (
                          <Badge key={tag} variant='secondary'>
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='grid grid-cols-3 gap-4'>
                  <div>
                    <p className='text-sm font-medium text-muted-foreground'>
                      Price
                    </p>
                    <p className='mt-1 text-xl font-semibold'>
                      {formatCurrency(product.price)}
                    </p>
                  </div>
                  {product.compareAtPrice && (
                    <div>
                      <p className='text-sm font-medium text-muted-foreground'>
                        Compare at
                      </p>
                      <p className='mt-1 text-xl text-muted-foreground line-through'>
                        {formatCurrency(product.compareAtPrice)}
                      </p>
                    </div>
                  )}
                  {product.costPrice && (
                    <div>
                      <p className='text-sm font-medium text-muted-foreground'>
                        Cost
                      </p>
                      <p className='mt-1 text-xl'>
                        {formatCurrency(product.costPrice)}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Inventory</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='grid grid-cols-3 gap-4'>
                  <div>
                    <p className='text-sm font-medium text-muted-foreground'>
                      Stock
                    </p>
                    <p className='mt-1 text-xl font-semibold'>
                      {product.stock}
                    </p>
                  </div>
                  <div>
                    <p className='text-sm font-medium text-muted-foreground'>
                      Low Stock Alert
                    </p>
                    <p className='mt-1 text-xl'>{product.lowStockThreshold}</p>
                  </div>
                  <div>
                    <p className='text-sm font-medium text-muted-foreground'>
                      Barcode
                    </p>
                    <p className='mt-1'>{product.barcode || '—'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className='space-y-6'>
            <Card>
              <CardHeader>
                <CardTitle>Status</CardTitle>
              </CardHeader>
              <CardContent>
                <ProductStatusBadge status={product.status} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Shipping</CardTitle>
              </CardHeader>
              <CardContent className='space-y-3'>
                {product.isDigital ? (
                  <Badge variant='secondary'>Digital Product</Badge>
                ) : (
                  <div>
                    <p className='text-sm font-medium text-muted-foreground'>
                      Weight
                    </p>
                    <p className='mt-1'>
                      {product.weight} {product.weightUnit}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Options</CardTitle>
              </CardHeader>
              <CardContent className='space-y-3'>
                <div className='flex items-center justify-between'>
                  <span className='text-sm'>Featured</span>
                  <Badge variant={product.isFeatured ? 'default' : 'outline'}>
                    {product.isFeatured ? 'Yes' : 'No'}
                  </Badge>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-sm'>Digital</span>
                  <Badge variant={product.isDigital ? 'default' : 'outline'}>
                    {product.isDigital ? 'Yes' : 'No'}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Timestamps</CardTitle>
              </CardHeader>
              <CardContent className='space-y-3 text-sm'>
                <div>
                  <p className='font-medium text-muted-foreground'>Created</p>
                  <p>{new Date(product.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className='font-medium text-muted-foreground'>Updated</p>
                  <p>{new Date(product.updatedAt).toLocaleDateString()}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Main>
    </>
  )
}
