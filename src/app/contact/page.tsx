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

      <Heading highlight='Send me a message.'>
        Let&apos;s work together.
      </Heading>

      <main>
        <Section>
          <SectionTitle>I usually reply within a few hours</SectionTitle>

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
