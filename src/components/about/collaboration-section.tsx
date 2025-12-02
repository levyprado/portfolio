import AnimatedSection from '@/components/ui/animated-section'
import Button from '@/components/ui/button'
import { DownloadSimpleIcon } from '@phosphor-icons/react/dist/ssr'

export default function CollaborationSection() {
  return (
    <AnimatedSection>
      <h3 className='text-2xl font-medium md:text-3xl'>
        Let&apos;s build something great together
      </h3>
      <p className='font-serif text-lg leading-relaxed text-accent'>
        I speak Portuguese and English fluently, work in -03 timezone, and
        usually code when most people are sleeping.
      </p>
      <div className='flex gap-4'>
        <Button href='/'>
          Download résumé
          <DownloadSimpleIcon size={20} weight='regular' />
        </Button>
        <Button href='/contact'>Get in touch</Button>
      </div>
    </AnimatedSection>
  )
}
