import { cn } from '@/lib/utils'
import { Plus, FileText, Users, TrendingUp } from 'lucide-react'

interface EmptyStateProps {
  icon?: 'plus' | 'document' | 'users' | 'chart'
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
  className?: string
}

const icons = {
  plus: Plus,
  document: FileText,
  users: Users,
  chart: TrendingUp,
}

export default function EmptyState({
  icon = 'plus',
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  const Icon = icons[icon]

  return (
    <div className={cn('flex flex-col items-center justify-center py-12 text-center', className)}>
      <div className="w-12 h-12 rounded-full bg-bg-elevated flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-text-tertiary" />
      </div>
      <h3 className="text-lg font-medium text-text-primary mb-2">{title}</h3>
      <p className="text-sm text-text-secondary max-w-sm mb-4">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-4 py-2 bg-accent text-white rounded-md text-sm font-medium hover:bg-accent-hover transition-fast"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
