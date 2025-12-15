import Image from 'next/image'
import { LoginForm } from '@/components/auth/login-form'

export default function LoginPage() {
  return (
    <main className="grid min-h-screen w-full lg:grid-cols-2">
      {/* Kolom Kiri: Form */}
      <div className="flex flex-col items-center justify-center bg-white px-8 py-12">
        <LoginForm />
      </div>

      {/* Kolom Kanan: Gambar (Hanya muncul di layar besar / lg) */}
      <div className="relative hidden h-full w-full bg-gray-100 lg:block">
        <Image
          src="/images/local/login-pic.webp" // Pastikan gambar ada di folder public
          alt="Team meeting in office"
          fill
          className="object-cover"
          priority
        />
      </div>
    </main>
  )
}
