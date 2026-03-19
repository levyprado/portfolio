import Container from '@/components/layout/container'
import BackButton from '@/components/ui/back-button'
import ProjectDetails from '@/components/work/project-details'
import ProjectGallery from '@/components/work/project-gallery'
import { projects } from '@/lib/constants'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const project = projects.find((p) => p.id === id)

  if (!project) return {}

  return {
    title: project.title,
    description: project.description.slice(0, 160),
    alternates: {
      canonical: `https://levyprado.dev/work/${id}`,
    },
    openGraph: {
      title: `${project.title} | Levy Prado`,
      description: project.description.slice(0, 160),
      url: `https://levyprado.dev/work/${id}`,
    },
  }
}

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
        <ProjectDetails project={project} />
        <ProjectGallery project={project} />
      </main>
    </Container>
  )
}
