import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { SelectDropdown } from '@/components/select-dropdown'
import {
  discountFormSchema,
  type Discount,
  type DiscountFormInput,
  type DiscountFormValues,
} from '../types'

type DiscountFormProps = {
  defaultValues?: Discount
  onSubmit: (data: DiscountFormValues) => void
  isSubmitting?: boolean
}

export function DiscountForm({
  defaultValues,
  onSubmit,
  isSubmitting,
}: DiscountFormProps) {
  const isUpdate = !!defaultValues

  const form = useForm<DiscountFormInput, unknown, DiscountFormValues>({
    resolver: zodResolver(discountFormSchema),
    defaultValues: defaultValues
      ? {
          code: defaultValues.code,
          name: defaultValues.name,
          description: defaultValues.description || '',
          type: defaultValues.type,
          value: defaultValues.value,
          minOrderAmount: defaultValues.minOrderAmount || 0,
          maxUses: defaultValues.maxUses || 0,
          maxUsesPerCustomer: defaultValues.maxUsesPerCustomer || 0,
          applicableTo: defaultValues.applicableTo,
          startsAt: defaultValues.startsAt
            ? defaultValues.startsAt.slice(0, 16)
            : '',
          endsAt: defaultValues.endsAt ? defaultValues.endsAt.slice(0, 16) : '',
          isActive: defaultValues.isActive,
        }
      : {
          code: '',
          name: '',
          description: '',
          type: 'percentage',
          value: 0,
          minOrderAmount: 0,
          maxUses: 0,
          maxUsesPerCustomer: 0,
          applicableTo: 'all',
          startsAt: '',
          endsAt: '',
          isActive: true,
        },
  })

  const discountType = form.watch('type')

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
          {/* ── Left Column: Discount Details ──────────────── */}
          <div className='space-y-6 lg:col-span-2'>
            <Card>
              <CardHeader>
                <CardTitle>General Information</CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                  <FormField
                    control={form.control}
                    name='code'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Discount Code</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder='e.g. SUMMER25'
                            className='uppercase'
                            onChange={(e) =>
                              field.onChange(e.target.value.toUpperCase())
                            }
                          />
                        </FormControl>
                        <FormDescription>
                          Uppercase letters, numbers, hyphens and underscores
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='name'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Campaign Name</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder='e.g. Summer Sale 2025'
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name='description'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder='Optional notes about this discount...'
                          rows={3}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Discount Value</CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                  <FormField
                    control={form.control}
                    name='type'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Discount Type</FormLabel>
                        <SelectDropdown
                          defaultValue={field.value}
                          onValueChange={field.onChange}
                          placeholder='Select type'
                          items={[
                            { label: 'Percentage (%)', value: 'percentage' },
                            {
                              label: 'Fixed Amount ($)',
                              value: 'fixed_amount',
                            },
                            { label: 'Free Shipping', value: 'free_shipping' },
                            { label: 'Buy X Get Y', value: 'buy_x_get_y' },
                          ]}
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {discountType !== 'free_shipping' && (
                    <FormField
                      control={form.control}
                      name='value'
                      render={({ field: { value, ...field } }) => (
                        <FormItem>
                          <FormLabel>
                            {discountType === 'percentage'
                              ? 'Percentage (%)'
                              : 'Amount ($)'}
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              value={value as number}
                              type='number'
                              step={
                                discountType === 'percentage' ? '1' : '0.01'
                              }
                              min='0'
                              max={
                                discountType === 'percentage'
                                  ? '100'
                                  : undefined
                              }
                            />
                          </FormControl>
                          <FormDescription>
                            {discountType === 'percentage'
                              ? 'Max 100%'
                              : 'Flat discount amount'}
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                </div>
                <FormField
                  control={form.control}
                  name='minOrderAmount'
                  render={({ field: { value, ...field } }) => (
                    <FormItem>
                      <FormLabel>Minimum Order Amount ($)</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={value as number}
                          type='number'
                          step='0.01'
                          min='0'
                        />
                      </FormControl>
                      <FormDescription>
                        Set to 0 for no minimum requirement
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Usage Limits</CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                  <FormField
                    control={form.control}
                    name='maxUses'
                    render={({ field: { value, ...field } }) => (
                      <FormItem>
                        <FormLabel>Total Usage Limit</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            value={value as number}
                            type='number'
                            min='0'
                          />
                        </FormControl>
                        <FormDescription>0 = unlimited uses</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='maxUsesPerCustomer'
                    render={({ field: { value, ...field } }) => (
                      <FormItem>
                        <FormLabel>Limit per Customer</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            value={value as number}
                            type='number'
                            min='0'
                          />
                        </FormControl>
                        <FormDescription>
                          0 = unlimited per customer
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Schedule</CardTitle>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                  <FormField
                    control={form.control}
                    name='startsAt'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Date</FormLabel>
                        <FormControl>
                          <Input {...field} type='datetime-local' />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='endsAt'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>End Date</FormLabel>
                        <FormControl>
                          <Input {...field} type='datetime-local' />
                        </FormControl>
                        <FormDescription>
                          Leave empty for no expiration
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ── Right Column: Scope & Status ──────────────── */}
          <div className='space-y-6'>
            <Card>
              <CardHeader>
                <CardTitle>Status</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name='isActive'
                  render={({ field }) => (
                    <FormItem className='flex items-center justify-between rounded-lg border p-3'>
                      <div>
                        <FormLabel>Active</FormLabel>
                        <FormDescription>
                          Customers can use this discount
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Applicable To</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name='applicableTo'
                  render={({ field }) => (
                    <FormItem>
                      <SelectDropdown
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                        placeholder='Select scope'
                        items={[
                          { label: 'All Products', value: 'all' },
                          {
                            label: 'Specific Products',
                            value: 'specific_products',
                          },
                          {
                            label: 'Specific Categories',
                            value: 'specific_categories',
                          },
                        ]}
                      />
                      <FormDescription>
                        Which products this discount applies to
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator />

        <div className='flex items-center justify-end gap-4'>
          <Button type='button' variant='outline'>
            Cancel
          </Button>
          <Button type='submit' disabled={isSubmitting}>
            {isSubmitting
              ? 'Saving...'
              : isUpdate
                ? 'Update Discount'
                : 'Create Discount'}
          </Button>
        </div>
      </form>
    </Form>
  )
}
