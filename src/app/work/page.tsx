import Container from '@/components/layout/container'
import AnimatedSection from '@/components/ui/animated-section'
import BackButton from '@/components/ui/back-button'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import Heading from '@/components/ui/heading'
import { projects } from '@/lib/constants'
import { CaretRightIcon } from '@phosphor-icons/react/dist/ssr'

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
          <AnimatedSection
            key={project.title}
            threshold={0.35}
            className='gap-6'
          >
            <div className='space-y-2'>
              <h2 className='text-2xl font-semibold md:text-3xl'>
                {project.title}
              </h2>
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
        ))}
      </main>
    </Container>
  )
}
