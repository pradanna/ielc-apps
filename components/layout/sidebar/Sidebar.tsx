'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { SidebarSection } from '@/types/sidebar'
import { SidebarItemView } from './sidebar-item'
import { cn } from '@/lib/utils'

type SidebarProps = {
  sections: SidebarSection[] // Untuk ganti menuItems & financeItems jadi satu array sections
  isSidebarOpen: boolean
  logoExtended: string
  logoSimple: string
  path_active: string
}

export default function Sidebar({
  sections,
  isSidebarOpen,
  logoExtended,
  logoSimple,
  path_active,
}: SidebarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  const handleToggle = (name: string) => {
    setOpenMenu(openMenu === name ? null : name)
  }

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  if (!isHydrated) return null // Prevent hydration mismatch

  return (
    <aside
      className={cn(
        'z-20 flex h-screen flex-col border-r border-gray-200 bg-white shadow-sm transition-all duration-300',
        isSidebarOpen ? 'w-52' : 'w-20' // Ubah lebar sesuai preferensi
      )}
    >
      {/* 1. Logo Section */}
      <div className="flex items-center justify-center border-b border-gray-200 p-4">
        <Image
          src={isSidebarOpen ? logoExtended : logoSimple}
          alt="App Logo"
          width={isSidebarOpen ? 160 : 40}
          height={40}
          className="object-contain transition-all"
          priority
        />
      </div>

      {/* 2. Scrollable Menu Area */}
      <div className="flex-1 overflow-y-auto py-4">
        {sections.map((section, index) => (
          <div key={index} className="mb-6 pl-3">
            {/* Render Section Title jika ada (dan sidebar sedang terbuka) */}
            {section.title && isSidebarOpen && (
              <div className="mb-2 px-3 text-xs font-semibold tracking-wider text-gray-400 uppercase">
                {section.title}
              </div>
            )}

            {/* Render Separator jika sidebar tertutup agar tetap rapi */}
            {section.title && !isSidebarOpen && (
              <hr className="my-4 border-gray-200" />
            )}

            <ul className="space-y-1">
              {section.items.map((item) => (
                <SidebarItemView
                  key={item.name}
                  item={item}
                  isSidebarOpen={isSidebarOpen}
                  pathActive={path_active}
                  openMenu={openMenu}
                  onToggle={handleToggle}
                />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  )
}
