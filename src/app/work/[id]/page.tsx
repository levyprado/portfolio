import Container from '@/components/layout/container'
import AnimatedSection from '@/components/ui/animated-section'
import BackButton from '@/components/ui/back-button'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import Heading from '@/components/ui/heading'
import Section from '@/components/ui/section'
import SectionDescription from '@/components/ui/section-description'
import SectionTitle from '@/components/ui/section-title'
import { projects } from '@/lib/constants'
import {
  ArrowSquareOutIcon,
  GithubLogoIcon,
} from '@phosphor-icons/react/dist/ssr'
import Image from 'next/image'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)

  if (!project) {
    throw notFound()
  }

  return (
    <Container className='flex-1'>
      <header>
        <BackButton />
      </header>

      <main className='flex flex-col gap-16'>
        <Section className='gap-6'>
          <div className='flex flex-col gap-2'>
            <Heading>{project.title}</Heading>
            <p className='text-lg text-pretty text-accent md:text-xl'>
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

          <ul className='flex flex-wrap gap-3'>
            {project.stack.map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>

          <SectionDescription>{project.description}</SectionDescription>

          <div className='flex flex-wrap gap-3'>
            {project.links.map((link) => (
              <Button key={link.href} href='/'>
                {link.type === 'github' ? (
                  <GithubLogoIcon size={16} weight='bold' />
                ) : (
                  <ArrowSquareOutIcon size={16} weight='bold' />
                )}
                {link.label}
              </Button>
            ))}
          </div>
        </Section>

        {project.detailedImages.length > 1 && (
          <AnimatedSection threshold={0.25}>
            <SectionTitle>Gallery</SectionTitle>
            <div className='grid gap-3 md:grid-cols-2'>
              {project.detailedImages.map((image, index) => (
                <div
                  key={index}
                  className='aspect-video w-full overflow-hidden rounded-xl bg-secondary'
                >
                  <Image
                    src={image}
                    width={400}
                    height={225}
                    alt={`${project.title} screenshot ${index + 1}`}
                    className='size-full object-cover'
                  />
                </div>
              ))}
            </div>
          </AnimatedSection>
        )}
      </main>
    </Container>
  )
}
