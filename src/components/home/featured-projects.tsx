import { projects } from '@/lib/constants'
import Heading from '../ui/heading'
import Section from '../ui/section'
import ProjectCard from './project-card'

export default function FeaturedProjects() {
  return (
    <Section>
      <Heading as='h2'>I prefer to show, not tell.</Heading>

      <div className='flex flex-col gap-16'>
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            linkHref={project.linkHref}
          />
        ))}
      </div>
    </Section>
  )
}
