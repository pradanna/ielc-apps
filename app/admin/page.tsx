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
      <div />

      <main className="flex-1 overflow-y-auto p-8">{children}</main>
    </div>
  )
}
