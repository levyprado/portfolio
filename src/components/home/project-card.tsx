import { CaretRightIcon } from '@phosphor-icons/react/dist/ssr'
import { RouteType } from 'next/dist/lib/load-custom-routes'
import Image from 'next/image'
import { LinkProps } from 'next/link'
import Button from '../ui/button'

interface ProjectCardProps {
  title: string
  description: string
  imageSrc?: string
  linkHref: LinkProps<RouteType>['href']
}

export default function ProjectCard({
  title,
  description,
  imageSrc,
  linkHref,
}: ProjectCardProps) {
  return (
    <section className='flex flex-col gap-6'>
      <div className='flex gap-4'>
        <div className='flex flex-col items-center gap-4'>
          <div className='size-10 shrink-0 rounded-full bg-accent'></div>
          <div className='h-full w-0.5 grow bg-border' />
        </div>
        <div className='flex w-full flex-col gap-4'>
          <div className='space-y-2'>
            <h3 className='text-2xl font-medium text-balance'>{title}</h3>
            <p className='font-serif text-lg text-pretty text-accent'>
              {description}
            </p>
          </div>
          <div className='aspect-video w-full overflow-hidden rounded-xl bg-secondary'>
            {imageSrc && (
              <Image
                src={imageSrc}
                alt={title}
                className='h-full w-full object-cover'
              />
            )}
          </div>
        </div>
      </div>
      <Button href={linkHref}>
        View project
        <CaretRightIcon size={16} weight='regular' />
      </Button>
    </section>
  )
}
