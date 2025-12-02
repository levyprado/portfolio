'use client'

import { CaretLeftIcon } from '@phosphor-icons/react/dist/ssr'
import { useRouter } from 'next/navigation'

export default function BackButton() {
  const router = useRouter()

  const handleBackClick = () => {
    if (window.history.length > 1) {
      router.back()
    } else {
      router.push('/')
    }
  }

  return (
    <button
      onClick={handleBackClick}
      className='inline-flex cursor-pointer items-center justify-center gap-2 font-serif text-lg text-accent transition-colors hover:text-foreground'
    >
      <CaretLeftIcon size={20} weight='bold' />
      Go back
    </button>
  )
}
