import AnimatedSection from '@/components/ui/animated-section'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import type { Project } from '@/lib/constants'
import { CaretRightIcon } from '@phosphor-icons/react/dist/ssr'

interface ProjectItemProps {
  project: Project
}

export default function ProjectItem({ project }: ProjectItemProps) {
  return (
    <AnimatedSection threshold={0.3} className='gap-6'>
      <div className='space-y-2'>
        <h2 className='text-2xl font-semibold md:text-3xl'>{project.title}</h2>
        <p className='font-serif text-lg text-accent md:text-xl'>
          {project.description}
        </p>
      </div>
      <ul className='flex flex-wrap gap-3'>
        {project.stack.map((item) => (
          <li key={item}>
            <Badge>{item}</Badge>
          </li>
        ))}
      </ul>
      <div className='aspect-video w-full overflow-hidden rounded-xl bg-secondary'></div>
      <Button href={project.linkHref}>
        View project
        <CaretRightIcon size={16} weight='regular' />
      </Button>
    </AnimatedSection>
  )
}
