// src/config/menu-items.tsx (Pastikan ekstensinya .tsx)

import {
  House,
  Box,
  DollarSign,
  LayoutDashboard,
  Users,
  CalendarCheck,
  Target,
  Megaphone,
  MessageSquare,
  TicketPercent,
  PieChart,
} from 'lucide-react' // <-- Tambahkan Box dan DollarSign
import { SidebarSection } from '@/types/sidebar'

const iconSize = 20
export const crmSections: SidebarSection[] = [
  {
    title: 'Sales Pipeline',
    items: [
      {
        name: 'CRM Dashboard',
        href: '/admin/crm/dashboard',
        icon: <LayoutDashboard size={iconSize} />,
      },
      {
        name: 'Leads',
        href: '/crm/leads',
        icon: <Users size={iconSize} />,
      },

      {
        name: 'Placement Tests',
        href: '/crm/placement-tests',
        icon: <CalendarCheck size={iconSize} />,
        // Ini krusial untuk les bahasa. Lead -> Test -> Student.
        // Di sini admin memantau siapa yang sudah daftar tes tapi belum datang,
        // atau sudah tes tapi belum deal harga.
      },
      {
        name: 'Tasks & Activities',
        href: '/crm/tasks',
        icon: <Target size={iconSize} />,
        // To-do list untuk Admin Sales:
        // "Telpon Ibu Budi jam 2 siang", "Chat ulang Andi tanya hasil tes"
      },
    ],
  },

  // {
  //   title: 'Marketing & Outreach',
  //   items: [
  //     {
  //       name: 'Campaigns',
  //       href: '/crm/campaigns',
  //       icon: <Megaphone size={iconSize} />,
  //       // Lacak sumber murid: Dari Brosur sekolah A, Iklan IG, atau Referral?
  //     },
  //     {
  //       name: 'Broadcasts',
  //       href: '/crm/broadcasts',
  //       icon: <MessageSquare size={iconSize} />,
  //       // Kirim WA/Email massal untuk promo Back to School dsb.
  //     },
  //     {
  //       name: 'Promotions',
  //       href: '/crm/promotions',
  //       icon: <TicketPercent size={iconSize} />,
  //       // Manajemen Diskon: "Early Bird", "Sibling Discount", "Referral Code"
  //     },
  //   ],
  // },
  {
    title: 'Analytics',
    items: [
      {
        name: 'Sales Performance',
        href: '/crm/reports',
        icon: <PieChart size={iconSize} />,
        // Laporan: Berapa Lead bulan ini? Berapa Conversion Rate (Lead jadi Student)?
        // Admin mana yang paling banyak closing?
      },
    ],
  },

  // {
  //   title: 'Finance',
  //   items: [
  //     {
  //       name: 'Transactions',
  //       href: '/admin/finance',
  //       icon: <DollarSign size={iconSize} />,
  //       children: [
  //         // Note: icon div kosong ini valid, tapi lebih baik null jika tidak ada icon
  //         {
  //           name: 'Incomes',
  //           href: '/admin/finance/in',
  //           icon: <div className="h-4 w-4" />,
  //         },
  //         {
  //           name: 'Expenses',
  //           href: '/admin/finance/out',
  //           icon: <div className="h-4 w-4" />,
  //         },
  //       ],
  //     },
  //   ],
  // },
]
