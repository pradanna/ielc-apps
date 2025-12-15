'use client'

import Link from 'next/link'
import { ChevronDownIcon, ChevronRightIcon } from 'lucide-react'
import { cn } from '@/lib/utils' // Gunakan utility cn yang kita buat di awal
import { SidebarItem as SidebarItemType } from '@/types/sidebar'
import SidebarTooltip from './SidebarTooltip'

interface SidebarItemProps {
  item: SidebarItemType
  isSidebarOpen: boolean
  pathActive: string
  openMenu: string | null
  onToggle: (name: string) => void
}

export function SidebarItemView({
  item,
  isSidebarOpen,
  pathActive,
  openMenu,
  onToggle,
}: SidebarItemProps) {
  const hasChildren = item.children && item.children.length > 0
  const isOpen = openMenu === item.name
  const isActive =
    pathActive === item.href || pathActive.startsWith(`${item.href}/`)

  // Class dasar untuk item menu agar rapi
  const baseItemClass = cn(
    'flex w-full items-center justify-between rounded-l-full rounded-r-none px-3 py-2 text-sm font-medium transition-colors duration-200 text-sm cursor-pointer',
    isActive
      ? 'bg-primary text-white' // Ganti sesuai variable warna Anda
      : 'text-gray-600 hover:bg-primary-light'
  )

  // 1. Jika punya Sub-Menu (Children)
  if (hasChildren) {
    return (
      <li>
        <SidebarTooltip isSidebarOpen={isSidebarOpen} content={item.name}>
          <button
            onClick={() => onToggle(item.name)}
            className={cn(baseItemClass, isOpen && 'bg-gray-100')}
          >
            <div className="flex items-center gap-3">
              <span className="text-xs">{item.icon}</span>
              {isSidebarOpen && <span>{item.name}</span>}
            </div>
            {isSidebarOpen && (
              <ChevronDownIcon
                className={cn(
                  'h-4 w-4 transition-transform',
                  isOpen && 'rotate-180'
                )}
              />
            )}
          </button>
        </SidebarTooltip>

        {/* Dropdown Animation */}
        <div
          className={cn(
            'overflow-hidden transition-all duration-300 ease-in-out',
            isOpen ? 'max-h-96' : 'max-h-0'
          )}
        >
          <ul className="ml-2 border-l border-gray-200 py-1 pl-2">
            {' '}
            {/* Indentasi visual */}
            {item.children?.map((child) => (
              <SidebarItemView
                key={child.name}
                item={child}
                isSidebarOpen={isSidebarOpen}
                pathActive={pathActive}
                openMenu={openMenu} // Pass null agar child tidak punya logic toggle sendiri (opsional)
                onToggle={() => {}}
              />
            ))}
          </ul>
        </div>
      </li>
    )
  }

  // 2. Jika Item Biasa (Link)
  return (
    <li>
      <Link href={item.href}>
        <SidebarTooltip isSidebarOpen={isSidebarOpen} content={item.name}>
          <div className={baseItemClass}>
            <div className="flex items-center gap-3">
              <span className="text-xs">{item.icon}</span>
              {isSidebarOpen && <span>{item.name}</span>}
            </div>
          </div>
        </SidebarTooltip>
      </Link>
    </li>
  )
}
