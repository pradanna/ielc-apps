import { ReactNode } from 'react'

export type SidebarItem = {
  name: string
  href: string
  icon: ReactNode
  children?: SidebarItem[]
}

// Kita buat konsep "Section" agar tidak hardcode header menu
export type SidebarSection = {
  title?: string // Opsional (misal: "Warehouse Management")
  items: SidebarItem[]
}
