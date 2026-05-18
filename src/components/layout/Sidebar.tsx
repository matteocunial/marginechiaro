import { Link, useLocation } from 'react-router-dom'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  TrendingUp,
  ArrowDownCircle,
  Users,
  BarChart3,
  FileText,
  Settings,
  Menu,
  X,
} from 'lucide-react'

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/entrate', icon: TrendingUp, label: 'Entrate' },
  { path: '/spese', icon: ArrowDownCircle, label: 'Spese' },
  { path: '/clienti', icon: Users, label: 'Clienti' },
  { path: '/previsioni', icon: BarChart3, label: 'Previsioni' },
  { path: '/report', icon: FileText, label: 'Report' },
  { path: '/impostazioni', icon: Settings, label: 'Impostazioni' },
]

export default function Sidebar() {
  const location = useLocation()
  const { sidebarOpen, setSidebarOpen } = useUIStore()

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-full w-[220px] bg-bg-surface border-r border-border z-50 transition-transform duration-300 md:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h1 className="text-lg font-semibold text-text-primary">MargineChiaro</h1>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-text-secondary hover:text-text-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-fast',
                      isActive
                        ? 'bg-accent-muted text-accent border-l-2 border-accent'
                        : 'text-text-secondary hover:bg-bg-elevated hover:text-text-primary'
                    )}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>

      {/* Mobile toggle button */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="md:hidden fixed top-4 left-4 z-30 p-2 bg-bg-surface border border-border rounded-md text-text-primary"
      >
        <Menu className="w-5 h-5" />
      </button>
    </>
  )
}
