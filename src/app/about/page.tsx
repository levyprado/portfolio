import AboutMeSection from '@/components/about/about-me-section'
import AvailabilitySection from '@/components/about/availability-section'
import CollaborationSection from '@/components/about/collaboration-section'
import TechStackSection from '@/components/about/tech-stack-section'
import Container from '@/components/layout/container'
import BackButton from '@/components/ui/back-button'
import Heading from '@/components/ui/heading'

export default function AboutPage() {
  return (
    <Container>
      <header>
        <BackButton />
      </header>

      <Heading highlight='I build full-stack apps solo, and I ship fast.'>
        Hey, I&apos;m Levy. A self-taught developer based in Brazil.
      </Heading>

      <main className='flex flex-col gap-16'>
        <AboutMeSection />
        <TechStackSection />
        <AvailabilitySection />
        <CollaborationSection />
      </main>
    </Container>
  )
}
