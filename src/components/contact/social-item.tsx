import type { Social } from '@/lib/constants'
import { CaretRightIcon } from '@phosphor-icons/react/dist/ssr'

interface SocialItemProps {
  social: Social
}

export default function SocialItem({ social }: SocialItemProps) {
  return (
    <a
      href={social.href}
      target='_blank'
      rel='noopener noreferrer'
      className='group relative flex items-center justify-between overflow-hidden rounded-xl border p-3 text-accent after:absolute after:inset-0 after:-z-10 after:translate-y-full after:rounded-xl after:bg-secondary after:transition-transform after:duration-350 after:ease-out hover:after:translate-y-0'
    >
      <div className='flex items-center gap-3'>
        <span className='group-hover:text-foreground'>{social.icon}</span>
        <div className='flex flex-col'>
          <span className='text-lg leading-tight font-medium text-foreground'>
            {social.name}
          </span>
          <span className='leading-tight'>{social.username}</span>
        </div>
      </div>
      <CaretRightIcon
        size={20}
        weight='bold'
        className='transition-all duration-300 ease-out group-hover:-rotate-45 group-hover:text-foreground'
      />
    </a>
  )
}
