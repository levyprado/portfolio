import { cn } from '@/lib/utils'

export default function Section({
  children,
  className,
}: React.ComponentProps<'section'>) {
  return (
    <section className={cn('flex animate-slide-up flex-col gap-8', className)}>
      {children}
    </section>
  )
}
