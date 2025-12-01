import FeaturedProjects from '@/components/home/featured-projects'
import Hero from '@/components/home/hero'
import Container from '@/components/layout/container'
import Header from '@/components/layout/header'

export default function HomePage() {
  return (
    <Container>
      <Header />

      <main className='flex flex-col gap-16'>
        <Hero />
        <FeaturedProjects />
      </main>
    </Container>
  )
}
