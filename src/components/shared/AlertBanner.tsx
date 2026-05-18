import { cn } from '@/lib/utils'
import { AlertCircle, Info, AlertTriangle, CheckCircle } from 'lucide-react'

type AlertType = 'danger' | 'warning' | 'info' | 'success'

interface AlertBannerProps {
  type: AlertType
  title: string
  message: string
  actionLabel?: string
  actionLink?: string
  onAction?: () => void
  className?: string
}

const alertConfig = {
  danger: {
    icon: AlertCircle,
    bgColor: 'bg-danger-muted',
    textColor: 'text-danger',
    borderColor: 'border-danger',
  },
  warning: {
    icon: AlertTriangle,
    bgColor: 'bg-warning-muted',
    textColor: 'text-warning',
    borderColor: 'border-warning',
  },
  info: {
    icon: Info,
    bgColor: 'bg-accent-muted',
    textColor: 'text-accent',
    borderColor: 'border-accent',
  },
  success: {
    icon: CheckCircle,
    bgColor: 'bg-success-muted',
    textColor: 'text-success',
    borderColor: 'border-success',
  },
}

export default function AlertBanner({
  type,
  title,
  message,
  actionLabel,
  actionLink,
  onAction,
  className,
}: AlertBannerProps) {
  const config = alertConfig[type]
  const Icon = config.icon

  return (
    <div
      className={cn(
        'flex items-start gap-3 p-4 rounded-r-md border-l-4',
        config.bgColor,
        config.borderColor,
        className
      )}
    >
      <Icon className={cn('w-5 h-5 flex-shrink-0 mt-0.5', config.textColor)} />
      <div className="flex-1 min-w-0">
        <h3 className={cn('text-sm font-medium', config.textColor)}>{title}</h3>
        <p className="text-sm text-text-secondary mt-1">{message}</p>
        {(actionLabel || actionLink) && (
          <button
            onClick={onAction}
            className={cn(
              'mt-2 text-sm font-medium underline',
              config.textColor,
              'hover:opacity-80 transition-fast'
            )}
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  )
}
