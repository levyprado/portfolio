import Container from '@/components/layout/container'
import BackButton from '@/components/ui/back-button'
import Heading from '@/components/ui/heading'
import ProjectItem from '@/components/work/project-item'
import { projects } from '@/lib/constants'

export default function WorkPage() {
  return (
    <Container>
      <header>
        <BackButton />
      </header>

      <Heading highlight='Feel free to reach out with any questions.'>
        Some projects I&apos;ve worked on.
      </Heading>

      <main className='flex flex-col gap-16'>
        {projects.map((project) => (
          <ProjectItem key={project.title} project={project} />
        ))}
      </main>
    </Container>
  )
}
