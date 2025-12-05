import { cn } from '@/lib/utils'
import { RouteType } from 'next/dist/lib/load-custom-routes'
import Link, { LinkProps } from 'next/link'

const buttonStyles =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border bg-background px-6 py-2 font-serif text-accent transition-all hover:bg-secondary hover:text-foreground active:scale-[0.97] has-[>svg]:px-5 [&_svg]:pointer-events-none [&_svg]:shrink-0'

export function Button({
  href,
  children,
  className,
  ...props
}: LinkProps<RouteType>) {
  return (
    <Link href={href} className={cn(buttonStyles, className)} {...props}>
      {children}
    </Link>
  )
}

export function ExternalButton({
  href,
  children,
  className,
  ...props
}: React.ComponentProps<'a'>) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noreferrer noopener'
      className={cn(buttonStyles, className)}
      {...props}
    >
      {children}
    </a>
  )
}

export default Button
