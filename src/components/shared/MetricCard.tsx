import { cn } from '@/lib/utils'
import { formatCurrency, formatPercentage } from '@/lib/formatters'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface MetricCardProps {
  label: string
  value: number
  delta?: number
  prefix?: string
  suffix?: string
  className?: string
}

export default function MetricCard({ label, value, delta, prefix, suffix, className }: MetricCardProps) {
  const isPositive = delta !== undefined && delta > 0
  const isNegative = delta !== undefined && delta < 0

  return (
    <div className={cn('bg-bg-surface rounded-md p-4', className)}>
      <p className="text-xs text-text-secondary mb-1">{label}</p>
      <p className="text-2xl font-semibold text-text-primary tabular-nums">
        {prefix}
        {formatCurrency(value)}
        {suffix}
      </p>
      {delta !== undefined && (
        <div className="flex items-center gap-1 mt-2">
          {isPositive ? (
            <TrendingUp className="w-3 h-3 text-success" />
          ) : isNegative ? (
            <TrendingDown className="w-3 h-3 text-danger" />
          ) : null}
          <span
            className={cn(
              'text-xs font-medium tabular-nums',
              isPositive && 'text-success',
              isNegative && 'text-danger'
            )}
          >
            {isPositive && '+'}
            {formatPercentage(delta)}
          </span>
          <span className="text-xs text-text-tertiary">vs periodo precedente</span>
        </div>
      )}
    </div>
  )
}
