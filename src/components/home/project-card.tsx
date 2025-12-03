import { Project } from '@/lib/constants'
import { CaretRightIcon } from '@phosphor-icons/react/dist/ssr'
import AnimatedSection from '../ui/animated-section'
import Button from '../ui/button'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <AnimatedSection threshold={0.2}>
      <div className='flex w-full flex-col gap-4'>
        <div className='space-y-2'>
          <h3 className='text-2xl font-medium text-balance'>{project.title}</h3>
          <p className='font-serif text-lg text-pretty text-accent'>
            {project.tagline}
          </p>
        </div>
        <div className='aspect-[9/16.8] w-full overflow-hidden rounded-xl bg-secondary md:aspect-16/10'>
          <video
            src={project.gifPreview.desktop}
            autoPlay
            loop
            muted
            playsInline
            className='hidden size-full object-cover md:block'
          />
          <video
            src={project.gifPreview.mobile}
            autoPlay
            loop
            muted
            playsInline
            className='size-full object-cover object-top md:hidden'
          />
        </div>
      </div>
      <Button href={project.detailsHref}>
        View project
        <CaretRightIcon size={16} weight='regular' />
      </Button>
    </AnimatedSection>
  )
}
