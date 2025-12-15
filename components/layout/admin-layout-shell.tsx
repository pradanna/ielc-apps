'use client' // Wajib karena ada useState

import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import NavbarAdmin from '@/components/layout/navbar/NavbarAdmin'
import Sidebar from '@/components/layout/sidebar/Sidebar'
import { crmSections } from '@/config/crm-menu'
import { managementSections } from '@/config/management-menu'

interface AdminLayoutShellProps {
  children: React.ReactNode
  user: { name: string; image: string } // Data user di-pass dari parent
}

const allAdminMenus = [...crmSections, ...managementSections]
export default function AdminLayoutShell({
  children,
  user,
}: AdminLayoutShellProps) {
  const [isSidebarOpen, setSidebarOpen] = useState(true)
  const pathname = usePathname() // Pathname otomatis dinamis di sini

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev)
  }

  const onLogout = () => {
    console.log('Logout logic...')
    // router.push('/login')
  }

  return (
    <div className="flex h-screen w-full bg-gray-50">
      {/* Sidebar - State terhubung */}
      <Sidebar
        sections={allAdminMenus}
        isSidebarOpen={isSidebarOpen}
        logoExtended="/images/local/logo-full.png"
        logoSimple="/images/local/logo-simple.png"
        path_active={pathname}
      />

      {/* Area Kanan (Navbar + Konten) */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <NavbarAdmin
          currentPage={pathname.split('/').pop() || 'Dashboard'} // Judul halaman otomatis
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={toggleSidebar}
          profileName={user.name}
          profileImage={user.image}
          onLogout={onLogout}
        />

        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
  )
}
