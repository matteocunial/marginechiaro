import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hoverable?: boolean
}

export default function Card({ children, className, hoverable = false }: CardProps) {
  return (
    <div
      className={cn(
        'bg-bg-surface border border-border rounded-lg p-5 transition-fast',
        hoverable && 'hover:border-border-strong cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  )
}
