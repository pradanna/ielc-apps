import { Metadata } from 'next'
import AdminLayoutShell from '@/components/layout/admin-layout-shell'

// Clean Code: Metadata tetap jalan karena ini Server Component
export const metadata: Metadata = {
  title: 'Admin Dashboard',
  description: 'Halaman administrasi',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Simulasi fetch data user dari session/database (Server Side)
  // const session = await getSession();
  const userMock = {
    name: 'John Doe',
    image: '/images/local/default-avatar.png',
  }

  return <AdminLayoutShell user={userMock}>{children}</AdminLayoutShell>
}
