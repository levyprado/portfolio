import AnimatedSection from '@/components/ui/animated-section'
import Button, { ExternalButton } from '@/components/ui/button'
import { OPEN_TO_WORK } from '@/lib/constants'
import { DownloadSimpleIcon } from '@phosphor-icons/react/dist/ssr'
import SectionDescription from '../ui/section-description'
import SectionTitle from '../ui/section-title'

export default function CollaborationSection() {
  return (
    <AnimatedSection>
      <SectionTitle>Let&apos;s build something great together</SectionTitle>
      <SectionDescription>
        Fluent in Portuguese and English, -03 timezone, and usually coding while
        the world sleeps.
      </SectionDescription>

      <div className='flex flex-col gap-4 md:flex-row'>
        <ExternalButton href='/resume_en.pdf' download='levyprado-resume'>
          Download résumé
          <DownloadSimpleIcon size={20} weight='regular' />
        </ExternalButton>
        <Button href='/contact'>Get in touch</Button>
      </div>

      {OPEN_TO_WORK && (
        <span className='font-serif'>
          P.S. Currently available for remote full-time work.
        </span>
      )}
    </AnimatedSection>
  )
}
