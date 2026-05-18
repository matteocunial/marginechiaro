import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export default function Input({ label, error, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-xs font-medium text-text-secondary">
          {label}
        </label>
      )}
      <input
        className={cn(
          'h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none transition-fast',
          error && 'border-danger',
          className
        )}
        {...props}
      />
      {error && (
        <span className="text-xs text-danger">{error}</span>
      )}
    </div>
  )
}
