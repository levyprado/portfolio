import Button from '../ui/button'
import Heading from '../ui/heading'
import Section from '../ui/section'

export default function Hero() {
  return (
    <Section className='items-start'>
      <Heading>
        I&apos;m Levy and I build scalable and engaging web applications.
      </Heading>
      <Button href='/contact'>Get in touch</Button>
    </Section>
  )
}
