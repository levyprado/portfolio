import Container from '@/components/layout/container'
import AnimatedSection from '@/components/ui/animated-section'
import BackButton from '@/components/ui/back-button'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import Heading from '@/components/ui/heading'
import Section from '@/components/ui/section'
import { techStack } from '@/lib/constants'
import { DownloadSimpleIcon } from '@phosphor-icons/react/dist/ssr'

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
        <Section className='gap-6'>
          <h3 className='text-2xl font-medium md:text-3xl'>
            I treat every project like it&apos;s my own startup
          </h3>
          <p className='font-serif text-lg leading-relaxed text-accent'>
            I started coding seriously in January 2024. Less than two years
            later I&apos;ve already shipped production-grade social media
            platforms, e-commerce systems with admin panels, and AI-powered
            developer tools — all solo.
          </p>
          <p className='font-serif text-lg leading-relaxed text-accent'>
            No college degree. No bootcamp. Just pure obsession, early mornings,
            and the belief that if I don&apos;t know how to do something yet…
            I&apos;ll figure it out before sunrise.
          </p>
        </Section>

        <AnimatedSection>
          <h3 className='text-2xl font-medium md:text-3xl'>
            Current stack I own
          </h3>
          <div className='flex flex-wrap gap-3'>
            {techStack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <h2 className='text-2xl font-medium md:text-3xl'>
            What I&apos;m looking for
          </h2>
          <p className='font-serif text-lg leading-relaxed text-accent'>
            My first official remote full-time role. I&apos;ve been freelancing
            and building solo for almost two years — now I want to join a team
            that moves fast, ships often, and lets me own big pieces of the
            product.
          </p>
          <p className='font-serif text-lg leading-relaxed text-accent'>
            I&apos;m open to startups, agencies, product companies — anywhere I
            can keep shipping, keep learning at 10x speed, and keep treating the
            product like it&apos;s mine.
          </p>
        </AnimatedSection>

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
      </main>
    </Container>
  )
}
