import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TopbarProps {
  companyName?: string
  breadcrumb?: string
}

export default function Topbar({ companyName, breadcrumb = 'Dashboard' }: TopbarProps) {
  const { user, profile } = useAuthStore()
  const { theme, setTheme } = useUIStore()

  return (
    <header className="h-14 bg-bg-base border-b border-border flex items-center justify-between px-4 md:px-6">
      <div className="flex items-center gap-4">
        <h2 className="text-sm font-medium text-text-secondary">
          {companyName || profile?.company_name}
        </h2>
        <span className="text-text-tertiary">/</span>
        <span className="text-sm text-text-primary">{breadcrumb}</span>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className={cn(
            'p-2 rounded-md transition-fast',
            'hover:bg-bg-elevated text-text-secondary hover:text-text-primary'
          )}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white text-sm font-medium">
            {user?.email?.[0].toUpperCase() || profile?.full_name?.[0].toUpperCase() || 'U'}
          </div>
        </div>
      </div>
    </header>
  )
}
