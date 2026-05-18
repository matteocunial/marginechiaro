import { Button as ShadcnButton } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  children: React.ReactNode
}

export default function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
  return (
    <ShadcnButton
      className={cn(
        'h-9 px-4 text-sm font-medium transition-fast',
        variant === 'primary' && 'bg-accent text-white hover:bg-accent-hover active:scale-98',
        variant === 'secondary' && 'bg-transparent border border-border-strong text-text-primary hover:bg-bg-elevated',
        className
      )}
      {...props}
    >
      {children}
    </ShadcnButton>
  )
}
