'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { ArrowRightIcon, XIcon } from 'lucide-react'

type NavbarProps = {
  onToggleSidebar: () => void
  currentPage: string
  profileName: string
  profileImage?: string
  isSidebarOpen: boolean
  onLogout: () => void
}

export default function NavbarAdmin({
  isSidebarOpen,
  onToggleSidebar,
  currentPage,
  profileName,
  onLogout,
  profileImage = '/images/local/default-avatar.png',
}: NavbarProps) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <div className="relative z-40 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
      {/* Left - Sidebar Toggle + Page Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="cursor-pointer text-black transition-all duration-300 hover:text-gray-600"
        >
          {isSidebarOpen ? (
            <XIcon className="text-dark3 h-5 w-5 rotate-180" />
          ) : (
            <ArrowRightIcon className="text-dark3 h-5 w-5" />
          )}
        </button>
        <h1 className="text-lg font-semibold text-gray-800 capitalize">
          {currentPage}
        </h1>
      </div>

      {/* Right - Notification & Profile */}
      <div className="flex items-center gap-4">
        {/* Notification */}
        {/* <div className="relative">
          <button
            onClick={() => setNotifOpen((prev) => !prev)}
            className="p-1 cursor-pointer hover:bg-gray-100 rounded-full transition "
          >
            <BellIcon className="h-6 w-6 text-gray-700" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-md shadow-md border z-50">
              <div className="px-4 py-2 border-b">
                <span className="text-sm font-semibold text-gray-700">
                  Notifikasi
                </span>
              </div>
              <div
                onClick={() => setNotifOpen(false)}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm"
              >
                🔔 Notifikasi 1
              </div>
              <div
                onClick={() => setNotifOpen(false)}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm"
              >
                📦 Pesanan baru
              </div>
              <div
                onClick={() => setNotifOpen(false)}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm"
              >
                💬 Chat masuk
              </div>
            </div>
          )}
        </div> */}

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen((prev) => !prev)}
            className="h-8 w-8 cursor-pointer object-cover p-0 focus:outline-none"
          >
            <Image
              src={profileImage}
              alt="Profile"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full border border-gray-300 object-cover"
            />
          </button>
          {profileOpen && (
            <div className="absolute right-0 z-50 mt-2 w-56 rounded-md border border-gray-200 bg-white shadow-md">
              <div className="border-b border-gray-200 p-4">
                <p className="font-semibold text-gray-800">{profileName}</p>
                <p className="text-sm text-gray-500">Admin</p>
              </div>
              {/* <div
                onClick={() => setProfileOpen(false)}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm"
              >
                Profil Saya
              </div>
              <div
                onClick={() => setProfileOpen(false)}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm"
              >
                Akun
              </div> */}
              <div
                onClick={() => onLogout()}
                className="cursor-pointer px-4 py-2 text-sm text-red-500 hover:bg-red-50"
              >
                Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
