import { cn } from '@/lib/utils'

interface HeadingProps {
  children: React.ReactNode
  highlight?: string
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}

export default function Heading({
  children,
  highlight,
  as: Tag = 'h1',
  className,
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        'font-serif text-3xl leading-tight tracking-tight text-balance md:text-4xl',
        className,
      )}
    >
      {children}
      {highlight && <span className='text-secondary'>{highlight}</span>}
    </Tag>
  )
}
