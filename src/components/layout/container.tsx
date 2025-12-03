import { cn } from '@/lib/utils'

export default function Container({
  children,
  className,
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'mx-auto flex w-full max-w-[650px] animate-slide-up flex-col gap-16 px-5 py-10 md:px-0 md:pt-20',
        className,
      )}
    >
      {children}
    </div>
  )
}
