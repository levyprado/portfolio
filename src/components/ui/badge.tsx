import { cn } from '@/lib/utils'

export default function Badge({
  children,
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'inline-block cursor-default rounded-lg border bg-secondary px-3 py-1 text-sm font-medium transition-colors hover:bg-secondary-hover md:text-base',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
