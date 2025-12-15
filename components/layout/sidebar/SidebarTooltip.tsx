'use client'

import React, { useRef, useState } from 'react'

type SidebarTooltipProps = {
  isSidebarOpen: boolean
  children: React.ReactNode
  content: string
}

export default function SidebarTooltip({
  isSidebarOpen,
  children,
  content,
}: SidebarTooltipProps) {
  // 1. Kita butuh state untuk menyimpan posisi Y (atas-bawah)
  const [coords, setCoords] = useState({ top: 0, left: 0 })
  const triggerRef = useRef<HTMLDivElement>(null)

  const handleMouseEnter = () => {
    if (triggerRef.current) {
      // 2. Ambil posisi elemen tombol relatif terhadap layar monitor
      const rect = triggerRef.current.getBoundingClientRect()

      setCoords({
        // Posisi Top = Jarak tombol dari atas + setengah tinggi tombol (biar center)
        top: rect.top + rect.height / 2,
        // Posisi Left = Jarak tombol dari kiri + lebar tombol
        left: rect.right,
      })
    }
  }

  // Jika sidebar terbuka, kita tidak butuh tooltip (return children saja agar ringan)
  if (isSidebarOpen) return <>{children}</>

  return (
    <div
      ref={triggerRef}
      onMouseEnter={handleMouseEnter}
      className="group relative flex items-center" // Tambahkan flex items-center agar rapi
    >
      {children}

      {/* 3. Gunakan Portal Logic dengan 'fixed' */}
      <div
        className="bg-primary-light fixed z-50 hidden -translate-y-1/2 rounded-tr-lg rounded-br-lg px-4 py-2 text-sm font-semibold whitespace-nowrap text-black shadow-md group-hover:block"
        style={{
          top: coords.top,
          left: coords.left,
        }}
      >
        {content}
      </div>
    </div>
  )
}
