import Badge from '@/components/ui/badge'
import { ExternalButton } from '@/components/ui/button'
import Heading from '@/components/ui/heading'
import Section from '@/components/ui/section'
import SectionDescription from '@/components/ui/section-description'
import VideoPreview from '@/components/ui/video-preview'
import { Project } from '@/lib/constants'
import {
  ArrowSquareOutIcon,
  GithubLogoIcon,
} from '@phosphor-icons/react/dist/ssr'

interface ProjectDetailsProps {
  project: Project
}

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <Section className='gap-6'>
      <div className='flex flex-col gap-2'>
        <Heading>{project.title}</Heading>
        <p className='text-lg text-pretty text-accent md:text-xl'>
          {project.tagline}
        </p>
      </div>

      <VideoPreview
        srcMobile={project.gifPreview.mobile}
        srcDesktop={project.gifPreview.desktop}
      />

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
          <ExternalButton key={link.href} href={link.href}>
            {link.label}
            {link.type === 'github' ? (
              <GithubLogoIcon size={16} weight='bold' />
            ) : (
              <ArrowSquareOutIcon size={16} weight='bold' />
            )}
          </ExternalButton>
        ))}
      </div>
    </Section>
  )
}
