import { useNavigate } from '@tanstack/react-router'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { DiscountForm } from './components/discount-form'
import { useCreateDiscount } from './hooks/use-discounts'
import type { DiscountFormValues } from './types'

export function DiscountCreate() {
  const navigate = useNavigate()
  const createMutation = useCreateDiscount()

  const handleSubmit = (data: DiscountFormValues) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        navigate({ to: '/discounts' })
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
          <h2 className='text-2xl font-bold tracking-tight'>Create Discount</h2>
          <p className='text-muted-foreground'>
            Set up a new promotional discount or coupon code.
          </p>
        </div>
        <DiscountForm
          onSubmit={handleSubmit}
          isSubmitting={createMutation.isPending}
        />
      </Main>
    </>
  )
}
