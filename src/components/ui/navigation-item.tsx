'use client'

import { cn } from '@/lib/utils'
import { RouteType } from 'next/dist/lib/load-custom-routes'
import Link, { LinkProps } from 'next/link'
import { usePathname } from 'next/navigation'

export default function NavigationItem({
  href,
  children,
  className,
}: LinkProps<RouteType>) {
  const pathname = usePathname()

  return (
    <Link
      href={href}
      className={cn(
        'font-serif text-accent transition-colors hover:text-foreground',
        href === pathname && 'text-foreground',
        className,
      )}
    >
      {children}
    </Link>
  )
}
