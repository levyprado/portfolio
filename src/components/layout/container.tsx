import { cn } from '@/lib/utils'

export default function Container({
  children,
  className,
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'mx-auto flex max-w-[600px] flex-col gap-16 px-5 py-10 md:px-0 md:pt-14',
        className,
      )}
    >
      {children}
    </div>
  )
}
