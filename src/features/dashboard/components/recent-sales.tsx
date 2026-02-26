import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

const recentOrders = [
  {
    name: 'Olivia Martin',
    email: 'olivia.martin@email.com',
    avatar: '/avatars/01.png',
    amount: '+$1,999.00',
    status: 'delivered',
  },
  {
    name: 'Jackson Lee',
    email: 'jackson.lee@email.com',
    avatar: '/avatars/02.png',
    amount: '+$39.00',
    status: 'processing',
  },
  {
    name: 'Isabella Nguyen',
    email: 'isabella.nguyen@email.com',
    avatar: '/avatars/03.png',
    amount: '+$299.00',
    status: 'shipped',
  },
  {
    name: 'William Kim',
    email: 'will@email.com',
    avatar: '/avatars/04.png',
    amount: '+$99.00',
    status: 'pending',
  },
  {
    name: 'Sofia Davis',
    email: 'sofia.davis@email.com',
    avatar: '/avatars/05.png',
    amount: '+$2,499.00',
    status: 'delivered',
  },
]

const statusVariant: Record<string, 'default' | 'secondary' | 'outline'> = {
  delivered: 'default',
  shipped: 'secondary',
  processing: 'secondary',
  pending: 'outline',
}

export function RecentSales() {
  return (
    <div className='space-y-8'>
      {recentOrders.map((order) => (
        <div key={order.email} className='flex items-center'>
          <Avatar className='h-9 w-9'>
            <AvatarImage src={order.avatar} alt={order.name} />
            <AvatarFallback>
              {order.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </AvatarFallback>
          </Avatar>
          <div className='ms-4 space-y-1'>
            <p className='text-sm leading-none font-medium'>{order.name}</p>
            <p className='text-sm text-muted-foreground'>{order.email}</p>
          </div>
          <div className='ms-auto flex items-center gap-2'>
            <Badge
              variant={statusVariant[order.status] || 'outline'}
              className='text-xs'
            >
              {order.status}
            </Badge>
            <span className='font-medium'>{order.amount}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
