import SocialItem from '@/components/contact/social-item'
import Container from '@/components/layout/container'
import BackButton from '@/components/ui/back-button'
import Heading from '@/components/ui/heading'
import Section from '@/components/ui/section'
import SectionTitle from '@/components/ui/section-title'
import { socials } from '@/lib/constants'

export default function ContactPage() {
  return (
    <Container className='flex-1'>
      <header>
        <BackButton />
      </header>

      <Heading highlight='I usually reply within a few hours.'>
        Let&apos;s talk.
      </Heading>

      <main>
        <Section>
          <SectionTitle>Reach out directly</SectionTitle>

          <ul className='grid gap-4'>
            {socials.map((social) => (
              <li key={social.name}>
                <SocialItem social={social} />
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </Container>
  )
}
