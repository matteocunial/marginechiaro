import { ReactNode } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { useAuthStore } from '@/store/authStore'

interface PageLayoutProps {
  children: ReactNode
  breadcrumb?: string
}

export default function PageLayout({ children, breadcrumb }: PageLayoutProps) {
  const { profile } = useAuthStore()

  return (
    <div className="min-h-screen bg-bg-base">
      <Sidebar />
      <div className="md:ml-[220px]">
        <Topbar companyName={profile?.company_name} breadcrumb={breadcrumb} />
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  )
}
