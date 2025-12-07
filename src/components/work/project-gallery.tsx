import AnimatedSection from '@/components/ui/animated-section'
import SectionTitle from '@/components/ui/section-title'
import { Project } from '@/lib/constants'
import Image from 'next/image'

interface ProjectGalleryProps {
  project: Project
}

export default function ProjectGallery({ project }: ProjectGalleryProps) {
  if (project.detailedImages.length <= 1) {
    return null
  }

  return (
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
              width={1126}
              height={704}
              alt={`${project.title} screenshot ${index + 1}`}
              className='size-full object-cover'
            />
          </div>
        ))}
      </div>
    </AnimatedSection>
  )
}
