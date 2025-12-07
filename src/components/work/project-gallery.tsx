import AnimatedSection from '@/components/ui/animated-section'
import SectionTitle from '@/components/ui/section-title'
import { Project } from '@/lib/constants'
import { CornersOutIcon } from '@phosphor-icons/react/dist/ssr'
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
          <button
            key={index}
            className='group relative aspect-video w-full cursor-pointer overflow-hidden rounded-xl bg-secondary'
          >
            <Image
              src={image}
              width={1126}
              height={704}
              alt={`${project.title} screenshot ${index + 1}`}
              className='size-full object-cover transition-all duration-300 ease-out group-hover:scale-125 group-hover:contrast-90 group-focus-visible:scale-125 group-focus-visible:contrast-90'
            />
            <CornersOutIcon
              size={24}
              weight='bold'
              className='absolute top-1/2 left-1/2 -translate-1/2 scale-0 text-accent opacity-0 transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100'
            />
          </button>
        ))}
      </div>
    </AnimatedSection>
  )
}
