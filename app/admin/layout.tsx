import Sidebar from '@/components/layout/sidebar/Sidebar'
import { adminSections } from '@/config/admin-menu'
import React from 'react'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen w-full bg-gray-50">
      {/* Panggil Sidebar dengan props yang dibutuhkan */}
      <Sidebar
        sections={adminSections}
        isSidebarOpen={true} // Nanti bisa dibuat state management context jika ingin toggle
        logoExtended="/images/logo-full.png" // Ganti dengan path logo Anda
        logoSimple="/images/logo-icon.png" // Ganti dengan path logo Anda
        path_active="/admin" // Nanti gunakan hook usePathname() agar dinamis
      />

      <main className="flex-1 overflow-y-auto p-8">{children}</main>
    </div>
  )
}
