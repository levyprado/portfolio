import { CaretLeftIcon } from '@phosphor-icons/react/dist/ssr'
import Link from 'next/link'

export default function BackButton() {
  return (
    <Link
      href='/'
      className='inline-flex cursor-pointer items-center justify-center gap-2 font-serif text-lg text-accent transition-colors hover:text-foreground'
    >
      <CaretLeftIcon size={18} weight='regular' />
      Go back /
    </Link>
  )
}
