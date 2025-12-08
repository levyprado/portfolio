'use client'

import AnimatedSection from '@/components/ui/animated-section'
import SectionTitle from '@/components/ui/section-title'
import { Project } from '@/lib/constants'
import { Dialog } from '@base-ui-components/react/dialog'
import { CornersOutIcon, XIcon } from '@phosphor-icons/react/dist/ssr'
import Image from 'next/image'
import { useState } from 'react'

interface ProjectGalleryProps {
  project: Project
}

export default function ProjectGallery({ project }: ProjectGalleryProps) {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string>('')

  const handleImageClick = (image: string) => {
    setSelectedImage(image)
    setDialogOpen(true)
  }

  if (project.detailedImages.length <= 1) {
    return null
  }

  return (
    <>
      <AnimatedSection threshold={0.25}>
        <SectionTitle>Gallery</SectionTitle>
        <div className='grid gap-3 md:grid-cols-2'>
          {project.detailedImages.map((image, index) => (
            <button
              key={index}
              onClick={() => handleImageClick(image)}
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

      <Dialog.Root onOpenChange={setDialogOpen} open={dialogOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className='fixed inset-0 min-h-dvh bg-black/32 backdrop-blur-xs transition-all duration-250 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 supports-[-webkit-touch-callout:none]:absolute' />
          <Dialog.Popup className='fixed top-1/2 left-1/2 w-full max-w-[650px] -translate-1/2 px-4 transition-all duration-250 ease-out data-ending-style:scale-90 data-ending-style:opacity-0 data-starting-style:scale-90 data-starting-style:opacity-0 md:px-0'>
            <div className='relative aspect-video w-full overflow-hidden rounded-xl outline-none'>
              <Image
                src={selectedImage}
                width={1126}
                height={704}
                alt='Selected project screenshot'
                className='size-full object-cover outline-none'
              />
              <Dialog.Close className='absolute end-3 top-3 inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm'>
                <XIcon size={20} weight='bold' />
              </Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
