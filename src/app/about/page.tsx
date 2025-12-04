import AboutMeSection from '@/components/about/about-me-section'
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

      <Heading>
        No degree, no bootcamp. Just two years of shipping real products.
      </Heading>

      <main className='flex flex-col gap-16'>
        <AboutMeSection />
        <TechStackSection />
        <CollaborationSection />
      </main>
    </Container>
  )
}
