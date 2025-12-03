import { projects } from '@/lib/constants'
import Section from '../ui/section'
import SectionDescription from '../ui/section-description'
import SectionTitle from '../ui/section-title'
import ProjectCard from './project-card'

export default function FeaturedProjects() {
  return (
    <Section>
      <div className='flex flex-col gap-2'>
        <SectionTitle>I prefer to show, not tell.</SectionTitle>
        <SectionDescription>
          Some projects I&apos;ve worked on. Feel free to reach out with any
          questions.
        </SectionDescription>
      </div>

      <div className='flex flex-col gap-16'>
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  )
}
