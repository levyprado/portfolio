'use client'

import { cn } from '@/lib/utils'
import { useEffect, useRef } from 'react'

interface AnimatedSectionProps extends React.ComponentProps<'section'> {
  threshold?: number
}

export default function AnimatedSection({
  children,
  className,
  threshold = 0.75,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-slide-up')
          observer.unobserve(entry.target)
        }
      },
      { threshold },
    )

    if (ref.current) observer.observe(ref.current)

    return () => observer.disconnect()
  }, [threshold])

  return (
    <section
      ref={ref}
      className={cn('flex flex-col gap-6 opacity-0', className)}
    >
      {children}
    </section>
  )
}
