import { Project } from '@/lib/constants'
import { CaretRightIcon } from '@phosphor-icons/react/dist/ssr'
import AnimatedSection from '../ui/animated-section'
import Button from '../ui/button'
import VideoPreview from '../ui/video-preview'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <AnimatedSection threshold={0.2}>
      <div className='flex w-full flex-col gap-4'>
        <div className='flex flex-col gap-2'>
          <h3 className='text-2xl font-medium text-balance'>{project.title}</h3>
          <p className='font-serif text-lg text-pretty text-accent'>
            {project.tagline}
          </p>
        </div>

        <VideoPreview
          srcMobile={project.gifPreview.mobile}
          srcDesktop={project.gifPreview.desktop}
        />
      </div>
      <Button href={project.detailsHref}>
        View project
        <CaretRightIcon size={16} weight='regular' />
      </Button>
    </AnimatedSection>
  )
}
