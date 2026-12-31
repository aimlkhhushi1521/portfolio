import { cn } from '@/lib/utils'

type BentoCardProps = {
  children: React.ReactNode
  className?: string
  as?: 'article' | 'div' | 'li'
}

export function BentoCard({ children, className, as: Component = 'div' }: BentoCardProps) {
  return (
    <Component
      className={cn(
        'group relative flex flex-col border border-border bg-card p-6 transition-[border-color,box-shadow] duration-200 hover:border-primary/60 hover:shadow-offset md:p-8',
        className,
      )}
    >
      {children}
    </Component>
  )
}
