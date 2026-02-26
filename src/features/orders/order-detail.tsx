import { useNavigate, useParams } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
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
import { useOrder } from './hooks/use-orders'

export function OrderDetail() {
  const { orderId } = useParams({ from: '/_authenticated/orders/$orderId/' })
  const navigate = useNavigate()
  const { data, isLoading } = useOrder(orderId)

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
          <Skeleton className='h-8 w-64' />
          <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
            <Skeleton className='h-96 lg:col-span-2' />
            <Skeleton className='h-64' />
          </div>
        </Main>
      </>
    )
  }

  const order = data?.data

  if (!order) {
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
          <p className='text-muted-foreground'>Order not found.</p>
        </Main>
      </>
    )
  }

  const formatCurrency = (v: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(v)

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
        <div className='flex items-center gap-4'>
          <Button
            variant='outline'
            size='icon'
            onClick={() => navigate({ to: '/orders' })}
          >
            <ArrowLeft className='h-4 w-4' />
          </Button>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>
              Order #{order.orderNumber}
            </h2>
            <p className='text-muted-foreground'>
              {order.customerName} •{' '}
              {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
          <div className='space-y-6 lg:col-span-2'>
            <Card>
              <CardHeader>
                <CardTitle>Items ({order.items.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='space-y-4'>
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className='flex items-center justify-between'
                    >
                      <div className='flex items-center gap-3'>
                        {item.productImage ? (
                          <img
                            src={item.productImage}
                            alt={item.productName}
                            className='size-12 rounded border object-cover'
                          />
                        ) : (
                          <div className='flex size-12 items-center justify-center rounded border bg-muted text-xs'>
                            IMG
                          </div>
                        )}
                        <div>
                          <p className='font-medium'>{item.productName}</p>
                          <p className='text-sm text-muted-foreground'>
                            SKU: {item.sku} × {item.quantity}
                          </p>
                        </div>
                      </div>
                      <p className='font-medium'>
                        {formatCurrency(item.totalPrice)}
                      </p>
                    </div>
                  ))}
                  <Separator />
                  <div className='space-y-2 text-sm'>
                    <div className='flex justify-between'>
                      <span>Subtotal</span>
                      <span>{formatCurrency(order.subtotal)}</span>
                    </div>
                    <div className='flex justify-between'>
                      <span>Shipping</span>
                      <span>{formatCurrency(order.shippingCost)}</span>
                    </div>
                    <div className='flex justify-between'>
                      <span>Tax</span>
                      <span>{formatCurrency(order.tax)}</span>
                    </div>
                    {order.discount > 0 && (
                      <div className='flex justify-between text-green-600'>
                        <span>Discount</span>
                        <span>-{formatCurrency(order.discount)}</span>
                      </div>
                    )}
                    <Separator />
                    <div className='flex justify-between text-base font-semibold'>
                      <span>Total</span>
                      <span>{formatCurrency(order.total)}</span>
                    </div>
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
              <CardContent className='space-y-3'>
                <div>
                  <p className='text-sm text-muted-foreground'>Order Status</p>
                  <Badge className='mt-1'>{order.status}</Badge>
                </div>
                <div>
                  <p className='text-sm text-muted-foreground'>Payment</p>
                  <Badge variant='outline' className='mt-1'>
                    {order.paymentStatus}
                  </Badge>
                </div>
                {order.trackingNumber && (
                  <div>
                    <p className='text-sm text-muted-foreground'>Tracking</p>
                    <p className='mt-1 font-mono text-sm'>
                      {order.trackingNumber}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent className='text-sm'>
                <p>
                  {order.shippingAddress.firstName}{' '}
                  {order.shippingAddress.lastName}
                </p>
                <p>{order.shippingAddress.address1}</p>
                {order.shippingAddress.address2 && (
                  <p>{order.shippingAddress.address2}</p>
                )}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                  {order.shippingAddress.postalCode}
                </p>
                <p>{order.shippingAddress.country}</p>
                <p className='mt-2 text-muted-foreground'>
                  {order.shippingAddress.phone}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Main>
    </>
  )
}
