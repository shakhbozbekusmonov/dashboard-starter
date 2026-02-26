import {
  BarChart3,
  Bell,
  CreditCard,
  FolderTree,
  LayoutDashboard,
  Monitor,
  Package,
  Palette,
  Percent,
  Settings,
  ShoppingCart,
  Star,
  UserCog,
  Users,
  Warehouse,
  Wrench,
} from 'lucide-react'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'Admin',
    email: 'admin@ecommerce.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'Ecommerce Admin',
      logo: ShoppingCart,
      plan: 'Enterprise',
    },
  ],
  navGroups: [
    {
      title: 'Overview',
      items: [
        {
          title: 'Dashboard',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: 'Analytics',
          url: '/analytics',
          icon: BarChart3,
        },
      ],
    },
    {
      title: 'Catalog',
      items: [
        {
          title: 'Products',
          url: '/products',
          icon: Package,
        },
        {
          title: 'Categories',
          url: '/categories',
          icon: FolderTree,
        },
        {
          title: 'Inventory',
          url: '/inventory',
          icon: Warehouse,
        },
      ],
    },
    {
      title: 'Sales',
      items: [
        {
          title: 'Orders',
          url: '/orders',
          icon: ShoppingCart,
        },
        {
          title: 'Customers',
          url: '/customers',
          icon: Users,
        },
        {
          title: 'Payments',
          url: '/payments',
          icon: CreditCard,
        },
      ],
    },
    {
      title: 'Marketing',
      items: [
        {
          title: 'Discounts',
          url: '/discounts',
          icon: Percent,
        },
        {
          title: 'Reviews',
          url: '/reviews',
          icon: Star,
        },
      ],
    },
    {
      title: 'System',
      items: [
        {
          title: 'Settings',
          icon: Settings,
          items: [
            {
              title: 'Profile',
              url: '/settings',
              icon: UserCog,
            },
            {
              title: 'Account',
              url: '/settings/account',
              icon: Wrench,
            },
            {
              title: 'Appearance',
              url: '/settings/appearance',
              icon: Palette,
            },
            {
              title: 'Notifications',
              url: '/settings/notifications',
              icon: Bell,
            },
            {
              title: 'Display',
              url: '/settings/display',
              icon: Monitor,
            },
          ],
        },
      ],
    },
  ],
}
