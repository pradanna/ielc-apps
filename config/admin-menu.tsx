// src/config/menu-items.tsx (Pastikan ekstensinya .tsx)

import { House, Box, DollarSign } from 'lucide-react' // <-- Tambahkan Box dan DollarSign
import { SidebarSection } from '@/types/sidebar'

export const adminSections: SidebarSection[] = [
  {
    title: 'Warehouse Management',
    items: [
      { name: 'Dashboard', href: '/admin', icon: <House /> },
      { name: 'Inventory', href: '/admin/inventory', icon: <Box /> },
    ],
  },
  {
    title: 'Finance',
    items: [
      {
        name: 'Transactions',
        href: '/admin/finance',
        icon: <DollarSign />,
        children: [
          // Note: icon div kosong ini valid, tapi lebih baik null jika tidak ada icon
          {
            name: 'Incomes',
            href: '/admin/finance/in',
            icon: <div className="h-4 w-4" />,
          },
          {
            name: 'Expenses',
            href: '/admin/finance/out',
            icon: <div className="h-4 w-4" />,
          },
        ],
      },
    ],
  },
]
